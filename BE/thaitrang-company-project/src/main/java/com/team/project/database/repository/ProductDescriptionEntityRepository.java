package com.team.project.database.repository;

import com.team.project.database.entity.ProductDescriptionEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProductDescriptionEntityRepository extends JpaRepository<ProductDescriptionEntity, UUID> {
}

