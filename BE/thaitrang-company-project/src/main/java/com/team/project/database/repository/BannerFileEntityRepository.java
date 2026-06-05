package com.team.project.database.repository;

import com.team.project.database.entity.BannerFileEntity;
import com.team.project.database.model.ActiveStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface BannerFileEntityRepository extends JpaRepository<BannerFileEntity, UUID> {
    List<BannerFileEntity> findAllByStatus(ActiveStatus status);
}

