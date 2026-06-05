package com.team.project.database.repository;

import com.team.project.database.entity.EmailConfigEntity;
import com.team.project.database.model.ActiveStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface EmailConfigEntityRepository extends JpaRepository<EmailConfigEntity, UUID> {
    Optional<EmailConfigEntity> findFirstByStatus(ActiveStatus status);

    List<EmailConfigEntity> findByStatus(ActiveStatus status);
}
