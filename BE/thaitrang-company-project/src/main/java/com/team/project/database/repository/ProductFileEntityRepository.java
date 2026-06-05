package com.team.project.database.repository;

import com.team.project.database.entity.ProductFileEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ProductFileEntityRepository extends JpaRepository<ProductFileEntity, UUID> {

    List<ProductFileEntity> findAllByProductId(UUID productId);
}

