package com.team.project.database.service;

import com.team.project.lib.rest.RestException;
import com.team.project.database.entity.EmailConfigEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.repository.EmailConfigEntityRepository;
import com.team.project.enpoint.request.EmailConfigCreateForm;
import com.team.project.enpoint.request.EmailConfigUpdateForm;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Slf4j
@Service
public class EmailConfigEntityService extends AbstractEntityService<EmailConfigEntityRepository, EmailConfigEntity, UUID> {
    public EmailConfigEntityService(EmailConfigEntityRepository repository) {
        super(repository);
    }

    @Transactional
    public EmailConfigEntity create(EmailConfigCreateForm form) {
        EmailConfigEntity entity = new EmailConfigEntity();
        setEmailConfigValue(entity, form);
        if (entity.getStatus() == ActiveStatus.ACTIVE) {
            deactivateOtherActiveEmailConfig();
        }
        repository.save(entity);
        return entity;
    }

    @Transactional
    public EmailConfigEntity update(UUID id, EmailConfigUpdateForm form) {
        EmailConfigEntity entity = findById(id).orElseThrow(() -> RestException.badRequest("Exception.EmailConfigNotFound"));
        setEmailConfigValue(entity, form);
        if (entity.getStatus() == ActiveStatus.ACTIVE) {
            deactivateOtherActiveEmailConfig(entity.getId());
        }
        repository.save(entity);
        return entity;
    }

    @Transactional
    public EmailConfigEntity delete(UUID id) {
        EmailConfigEntity entity = findById(id).orElseThrow(() -> RestException.badRequest("Exception.EmailConfigNotFound"));
        if (entity.getStatus() == ActiveStatus.ACTIVE) {
            throw RestException.badRequest("Exception.UnableToDeleteActiveEmailConfig");
        }
        repository.delete(entity);
        return entity;
    }

    @Transactional
    public void deactivateOtherActiveEmailConfig(UUID... excludeIds) {
        List<EmailConfigEntity> active = repository.findByStatus(ActiveStatus.ACTIVE);
        active.forEach(entity -> {
            if (excludeIds == null || !Arrays.asList(excludeIds).contains(entity.getId())) {
                entity.setStatus(ActiveStatus.INACTIVE);
                repository.save(entity);
            }
        });
    }

    public Optional<EmailConfigEntity> findFirstByStatus(ActiveStatus status) {
        return repository.findFirstByStatus(status);
    }

    public List<EmailConfigEntity> findAllByStatus(ActiveStatus status) {
        return repository.findByStatus(status);
    }

    private void setEmailConfigValue(EmailConfigEntity entity, EmailConfigCreateForm form) {
        entity.setName(form.getName());
        entity.setStatus(form.getStatus());
        entity.setProtocol(form.getProtocol());
        entity.setHost(form.getHost());
        entity.setPort(form.getPort());
        entity.setSecure(form.getSecure());
        entity.setEmail(form.getEmail());
        entity.setPassword(form.getPassword());
    }

    private void setEmailConfigValue(EmailConfigEntity entity, EmailConfigUpdateForm form) {
        entity.setName(form.getName());
        entity.setStatus(form.getStatus());
        entity.setProtocol(form.getProtocol());
        entity.setHost(form.getHost());
        entity.setPort(form.getPort());
        entity.setSecure(form.getSecure());
        entity.setEmail(form.getEmail());
        if (StringUtils.hasText(form.getPassword())) {
            entity.setPassword(form.getPassword());
        }
    }
}
