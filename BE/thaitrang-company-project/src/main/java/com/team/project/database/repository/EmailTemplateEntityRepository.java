package com.team.project.database.repository;

import com.team.project.database.entity.EmailTemplateEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.EmailTemplateType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface EmailTemplateEntityRepository extends JpaRepository<EmailTemplateEntity, UUID> {
    Optional<EmailTemplateEntity> findFirstByTypeAndStatus(EmailTemplateType type, ActiveStatus status);

    Optional<EmailTemplateEntity> findAnyByTypeAndStatus(EmailTemplateType type, ActiveStatus status);

    List<EmailTemplateEntity> findByType(EmailTemplateType type);

}
