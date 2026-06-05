package com.team.project.enpoint.service;

import com.team.project.lib.rest.RestException;
import com.team.project.config.AppProperties;
import com.team.project.database.entity.AccountEntity;
import com.team.project.database.entity.EmailConfigEntity;
import com.team.project.database.entity.EmailTemplateEntity;
import com.team.project.database.entity.PurchaseEntity;
import com.team.project.database.model.*;
import com.team.project.database.service.EmailConfigEntityService;
import com.team.project.database.service.EmailTemplateEntityService;
import com.team.project.database.util.EmailMessage;
import jakarta.mail.Message;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;
import jakarta.servlet.http.HttpServletRequest;
import lombok.Getter;
import lombok.Setter;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.JavaMailSenderImpl;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;

import javax.net.ssl.SSLSocketFactory;
import java.io.UnsupportedEncodingException;
import java.text.SimpleDateFormat;
import java.util.*;

@Slf4j
@Service
public class EmailService {
    private final HttpServletRequest request;
    private final AppProperties appProperties;
    private final EmailConfigEntityService emailConfigEntityService;
    private final EmailTemplateEntityService emailTemplateEntityService;

    private final SimpleDateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss XXX");

    public EmailService(HttpServletRequest request, AppProperties appProperties, EmailConfigEntityService emailConfigEntityService, EmailTemplateEntityService emailTemplateEntityService) {
        this.request = request;
        this.appProperties = appProperties;
        this.emailConfigEntityService = emailConfigEntityService;
        this.emailTemplateEntityService = emailTemplateEntityService;
    }

    public void sendEmailPurchaseOrder(AccountEntity account, PurchaseEntity purchase) throws Exception {
        InternetAddress recipient = parseInternetAddress(account.getUserEmail(), account.getFullName())
                .orElseThrow(() -> RestException.badRequest("Invalid email address"));

        EmailConfigEntity emailConfig = emailConfigEntityService.findFirstByStatus(ActiveStatus.ACTIVE)
                .orElseThrow(() -> RestException.badRequest("No active email config found"));

        EmailTemplateConverter converter = emailTemplateEntityService.findAnyByTypeAndStatus(EmailTemplateType.PURCHASE_ORDER, ActiveStatus.ACTIVE)
                .map(EmailTemplateConverter::fromEntity)
                .orElseThrow(() -> RestException.badRequest("No active email template found"));

        setTemplateValues(converter, account);

        String accessLink = "{baseUrl}/web/purchase"
                .replace("{baseUrl}", appProperties.getDeployUrl().toString());
        converter.setParamValue(EmailTemplateKey.ACCESS_LINK, accessLink);
        converter.setParamValue(EmailTemplateKey.PURCHASE_ID, purchase.getId());
        converter.setParamValue(EmailTemplateKey.CUSTOMER_NAME, purchase.getCustomerName());
        converter.setParamValue(EmailTemplateKey.CUSTOMER_EMAIL, purchase.getCustomerEmail());
        converter.setParamValue(EmailTemplateKey.CUSTOMER_PHONE, purchase.getCustomerPhone());
        converter.setParamValue(EmailTemplateKey.CUSTOMER_ADDRESS, purchase.getCustomerAddress());
        converter.setParamValue(EmailTemplateKey.NOTE, purchase.getNote());

        EmailMessage emailMessage = createEmailMessage(converter);
        emailMessage.getTo().add(recipient);

        log.info("sendEmailSessionAuthorization::{}", converter.getParams());
        sendEmail(emailMessage, emailConfig);
    }

    @Async
    public void sendEmailPurchaseOrderAsync(AccountEntity account, PurchaseEntity purchaseId) {
        try {
            sendEmailPurchaseOrder(account, purchaseId);
        } catch (Exception e) {
            log.error(e.getMessage());
        }
    }

    public void sendEmail(EmailMessage emailMessage, EmailConfigEntity emailConfig) throws Exception {
        log.info("Logging Request on sendEmail...");
        loggingRequest();

        JavaMailSender sender = newJavaMailSender(emailConfig.getHost(), emailConfig.getPort(), emailConfig.getProtocol(),
                emailConfig.getSecure(), emailConfig.getEmail(), emailConfig.getPassword(), true);
        InternetAddress senderAddress = new InternetAddress(emailConfig.getEmail(), emailConfig.getName(), "UTF-8");

        MimeMessage message = sender.createMimeMessage();
        message.setFrom(senderAddress);
        emailMessage.getTo().forEach(address -> {
            try {
                message.addRecipient(Message.RecipientType.TO, address);
            } catch (MessagingException e) {
                log.warn("Failed to add recipient email TO {}: {}", address, e.getMessage());
            }
        });
        emailMessage.getCc().forEach(address -> {
            try {
                message.addRecipient(Message.RecipientType.CC, address);
            } catch (MessagingException e) {
                log.warn("Failed to add recipient email CC {}: {}", address, e.getMessage());
            }
        });
        emailMessage.getBcc().forEach(address -> {
            try {
                message.addRecipient(Message.RecipientType.BCC, address);
            } catch (MessagingException e) {
                log.warn("Failed to add recipient email BCC {}: {}", address, e.getMessage());
            }
        });
        message.setSubject(emailMessage.getSubject(), "UTF-8");
        message.setContent(emailMessage.toMimeMultipart());
        message.setSentDate(new Date());
        message.saveChanges();

        log.info("Sending email - Subject: {}", message.getSubject());
        sender.send(message);
        log.info("Email sent - Time: {} | Recipients: {}", message.getSentDate(), message.getAllRecipients().length);
    }

    public JavaMailSender newJavaMailSender(
            String host, int port, EmailProtocol protocol, EmailSecure emailSecure,
            String username, String password, boolean testConnection) throws MessagingException {
        JavaMailSenderImpl mailSender = new JavaMailSenderImpl();
        Properties mailProperties = new Properties();
        mailProperties.put("mail.smtp.debug", false);
        mailProperties.put("mail.smtp.auth", true);
        switch (emailSecure) {
            case SSL:
                mailProperties.put("mail.smtp.ssl.enable", true);
                mailProperties.put("mail.smtp.ssl.trust", "*");
                mailProperties.put("mail.smtp.socketFactory.class", SSLSocketFactory.class.getName());
                mailProperties.put("mail.smtp.socketFactory.fallback", false);
                mailProperties.put("mail.smtp.socketFactory.port", port);
                break;
            case TLS:
                mailProperties.put("mail.smtp.starttls.enable", true);
                mailProperties.put("mail.smtp.starttls.required", true);
                break;
        }
        mailSender.setJavaMailProperties(mailProperties);
        mailSender.setDefaultEncoding("UTF-8");

        mailSender.setHost(host);
        mailSender.setPort(port);
        mailSender.setProtocol(protocol.getValue());
        mailSender.setUsername(username);
        mailSender.setPassword(password);

        if (testConnection) {
            log.info("Testing JavaMail Connection... Host '{}', Port '{}', Email '{}',", host, port, username);
            mailSender.testConnection();
        }
        log.info("JavaMail Connected!");
        return mailSender;
    }

    @Getter
    @Setter
    public static class EmailTemplateConverter {
        private String subject;
        private String body;
        private List<EmailTemplateKey> keys;
        private HashMap<String, String> params;

        public static EmailTemplateConverter fromEntity(EmailTemplateEntity entity) {
            EmailTemplateConverter converter = new EmailTemplateConverter();
            converter.setSubject(entity.getSubject());
            converter.setBody(entity.getBody());
            converter.setKeys(entity.getType().getKeys());
            return converter;
        }

        public void setParamValue(EmailTemplateKey key, Object value) {
            if (keys != null && keys.contains(key)) {
                if (params == null)
                    params = new HashMap<>();
                params.put(key.getReplacement(), value != null ? value.toString() : "");
            }
        }

        public String getSubjectWithParams() {
            return replaceWithParams(subject);
        }

        public String getBodyWithParams() {
            return replaceWithParams(body);
        }

        private String replaceWithParams(String text) {
            if (params == null)
                params = new HashMap<>();
            String textWithParams = text != null ? text : "";
            for (Map.Entry<String, String> entry : params.entrySet()) {
                String key = entry.getKey();
                String value = entry.getValue();
                textWithParams = textWithParams.replace(key, value);
            }
            return textWithParams;
        }
    }

    public Optional<InternetAddress> parseInternetAddress(String email, String personal) {
        try {
            return Optional.of(new InternetAddress(email, personal, "UTF-8"));
        } catch (UnsupportedEncodingException e) {
            return Optional.empty();
        }
    }

    private EmailMessage createEmailMessage(EmailTemplateConverter converter) {
        EmailMessage emailMessage = new EmailMessage();
        emailMessage.setSubject(converter.getSubjectWithParams());
        emailMessage.setBody(converter.getBodyWithParams());
        return emailMessage;
    }

    private void setTemplateValues(EmailTemplateConverter converter, AccountEntity account) {
        converter.setParamValue(EmailTemplateKey.ACCOUNT_NAME, account.getFullName());
        converter.setParamValue(EmailTemplateKey.ACCOUNT_LOGIN, account.getUserLogin());
        converter.setParamValue(EmailTemplateKey.ACCOUNT_EMAIL, account.getUserEmail());
    }

    private void loggingRequest() {
        if (RequestContextHolder.getRequestAttributes() == null)
            return;
        log.info(">>>>>> Begin Request <<<<<<");
        try {
            log.info("RequestURI: {}", request.getRequestURI());
            log.info("RequestURL: {}", request.getRequestURL());
            log.info("RemoteHost: {}", request.getRemoteHost());
            log.info("RemoteAddr: {}", request.getRemoteAddr());
            log.info("RemotePort: {}", request.getRemotePort());
            request.getHeaderNames().asIterator().forEachRemaining(s -> {
                log.info("Header: {} = {}", s, request.getHeader(s));
            });
        } catch (Exception e) {
            log.error(e.getMessage(), e);
        }
        log.info("------ End Request ------");
    }
}
