package com.team.project.database.service;

import com.team.project.lib.convert.JsonUtil;
import com.team.project.config.AppProperties;
import com.team.project.database.entity.AccountEntity;
import com.team.project.database.entity.EmailConfigEntity;
import com.team.project.database.entity.EmailTemplateEntity;
import com.team.project.database.model.AccountRole;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.EmailTemplateType;
import com.team.project.database.repository.AccountEntityRepository;
import com.team.project.database.repository.EmailConfigEntityRepository;
import com.team.project.database.repository.EmailTemplateEntityRepository;
import com.team.project.enpoint.request.EmailConfigCreateForm;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.DefaultResourceLoader;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;

@Slf4j
@Service
public class DatabaseInitService {
    private final PasswordEncoder passwordEncoder;
    private final AccountEntityRepository accountEntityRepository;
    private final EmailConfigEntityRepository emailConfigEntityRepository;
    private final EmailTemplateEntityRepository emailTemplateEntityRepository;
    private final EmailConfigEntityService emailConfigEntityService;
    private final AppProperties appProperties;

    public DatabaseInitService(PasswordEncoder passwordEncoder, AccountEntityRepository accountEntityRepository, EmailConfigEntityRepository emailConfigEntityRepository, EmailTemplateEntityRepository emailTemplateEntityRepository, EmailConfigEntityService emailConfigEntityService, AppProperties appProperties) {
        this.passwordEncoder = passwordEncoder;
        this.accountEntityRepository = accountEntityRepository;
        this.emailConfigEntityRepository = emailConfigEntityRepository;
        this.emailTemplateEntityRepository = emailTemplateEntityRepository;
        this.emailConfigEntityService = emailConfigEntityService;
        this.appProperties = appProperties;
    }

    @PostConstruct
    public void onPostConstruct() {
        // Init AdminAccount
        AccountEntity entity = accountEntityRepository.findByUserLogin("admin").orElse(null);
        if (entity == null) {
            entity = new AccountEntity();
            entity.setUserLogin("admin");
            entity.setUserEmail("nq.vu@vtcsmarttech.com.vn");
            entity.setFullName("Admin");
            entity.setPassword(passwordEncoder.encode("admin@123"));
            entity.setRole(AccountRole.ADMIN);
            accountEntityRepository.save(entity);
            log.info("Created Account: login: {}, role: {}", entity.getUserLogin(), entity.getRole());
        } else {
            entity.setUserLogin("admin");
            entity.setRole(AccountRole.ADMIN);
            accountEntityRepository.save(entity);
            log.info("Updated Account: login: {}, role: {}", entity.getUserLogin(), entity.getRole());
        }

        // Init EmailConfig
        if (appProperties.getMailConfig() != null && emailConfigEntityRepository.findFirstByStatus(ActiveStatus.ACTIVE).isEmpty()) {
            AppProperties.MailConfig mailConfig = appProperties.getMailConfig();
            EmailConfigEntity emailConfig = emailConfigEntityService.create(EmailConfigCreateForm.builder()
                    .protocol(mailConfig.getProtocol())
                    .host(mailConfig.getHost())
                    .port(mailConfig.getPort())
                    .name(mailConfig.getSender())
                    .email(mailConfig.getUsername())
                    .password(mailConfig.getPassword())
                    .secure(mailConfig.getSecure())
                    .status(ActiveStatus.ACTIVE)
                    .build());
            log.info("Created email config: {}", emailConfig.getEmail());
        }

        // Init EmailTemplates
        createEmailTemplates();
    }

    private void createEmailTemplates() {
        ResourceLoader resourceLoader = new DefaultResourceLoader();
        String classPathFolder = "classpath:/emails/";
        Arrays.stream(EmailTemplateType.values()).forEach(type -> {
            if (emailTemplateEntityRepository.findAnyByTypeAndStatus(type, ActiveStatus.ACTIVE).isEmpty()) {
                try {
                    Resource resource = resourceLoader.getResource(classPathFolder + type.name() + ".json");
                    String json = resource.getContentAsString(StandardCharsets.UTF_8);
                    EmailTemplateEntity emailTemplate = JsonUtil.fromJson(json, EmailTemplateEntity.class, null);
                    if (emailTemplate != null) {
                        emailTemplate.setName(type.name());
                        emailTemplate.setType(type);
                        emailTemplate.setStatus(ActiveStatus.ACTIVE);
                        emailTemplateEntityRepository.save(emailTemplate);
                        log.info("Created email template: {}", emailTemplate.getType());
                    }
                } catch (Exception e) {
                    log.error(e.getMessage());
                }
            }
        });
    }
}
