package com.team.project.database.repository;

import com.team.project.database.entity.ProductFileDetailEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ProductFileDetailEntityRepository extends JpaRepository<ProductFileDetailEntity, UUID> {
}

