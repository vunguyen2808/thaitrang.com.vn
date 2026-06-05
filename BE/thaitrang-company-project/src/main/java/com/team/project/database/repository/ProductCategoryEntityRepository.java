package com.team.project.database.repository;

import com.team.project.database.entity.ProductCategoryEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ProductCategoryEntityRepository extends JpaRepository<ProductCategoryEntity, UUID> {

    List<ProductCategoryEntity> findAllByOrderByUpdateTimeDesc();
}

