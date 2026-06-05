package com.team.project.database.service;

import com.team.project.lib.rest.RestException;
import com.team.project.database.entity.EmailTemplateEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.EmailTemplateType;
import com.team.project.database.repository.EmailTemplateEntityRepository;
import com.team.project.enpoint.request.EmailTemplateCreateUpdateForm;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Slf4j
@Service
public class EmailTemplateEntityService extends AbstractEntityService<EmailTemplateEntityRepository, EmailTemplateEntity, UUID> {
    public EmailTemplateEntityService(EmailTemplateEntityRepository repository) {
        super(repository);
    }

    @Transactional
    public EmailTemplateEntity create(EmailTemplateCreateUpdateForm form) {
        EmailTemplateEntity entity = new EmailTemplateEntity();
        setEmailTemplateValue(entity, form);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public EmailTemplateEntity update(UUID id, EmailTemplateCreateUpdateForm form) {
        EmailTemplateEntity entity = findById(id).orElseThrow(() -> RestException.badRequest("Email template does not exist"));
        setEmailTemplateValue(entity, form);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public EmailTemplateEntity activateOnly(UUID id) {
        EmailTemplateEntity entity = findById(id).orElseThrow(() -> RestException.badRequest("Email template does not exist"));
        List<EmailTemplateEntity> list = repository.findByType(entity.getType());
        list.forEach(emailTemplateEntity -> {
            if (!emailTemplateEntity.getId().equals(id)) {
                emailTemplateEntity.setStatus(ActiveStatus.INACTIVE);
                repository.save(emailTemplateEntity);
            }
        });
        entity.setStatus(ActiveStatus.ACTIVE);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public EmailTemplateEntity delete(UUID id) {
        EmailTemplateEntity entity = findById(id).orElseThrow(() -> RestException.badRequest("Email template does not exist"));
        repository.delete(entity);
        return entity;
    }

    public Optional<EmailTemplateEntity> findFirstByTypeAndStatus(EmailTemplateType type, ActiveStatus status) {
        return repository.findFirstByTypeAndStatus(type, status);
    }

    public Optional<EmailTemplateEntity> findAnyByTypeAndStatus(EmailTemplateType type, ActiveStatus status) {
        return repository.findAnyByTypeAndStatus(type, status).stream().findAny();
    }

    private void setEmailTemplateValue(EmailTemplateEntity entity, EmailTemplateCreateUpdateForm form) {
        entity.setName(form.getName());
        entity.setType(form.getType());
        entity.setSubject(form.getSubject());
        entity.setBody(form.getBody());
        entity.setStatus(form.getStatus());
    }
}
