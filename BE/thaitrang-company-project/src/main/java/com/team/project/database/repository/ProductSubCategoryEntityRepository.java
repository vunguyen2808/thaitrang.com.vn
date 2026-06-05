package com.team.project.database.repository;

import com.team.project.database.entity.ProductSubCategoryEntity;
import com.team.project.database.model.ActiveStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ProductSubCategoryEntityRepository extends JpaRepository<ProductSubCategoryEntity, UUID> {

    List<ProductSubCategoryEntity> findAllByOrderByUpdateTimeDesc();

    List<ProductSubCategoryEntity> findAllByStatusOrderByUpdateTimeDesc(ActiveStatus status);
}

