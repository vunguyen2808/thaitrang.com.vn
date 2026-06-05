package com.team.project.database.repository;

import com.team.project.database.entity.PostCategoryEntity;
import com.team.project.database.entity.ProductCollectionEntity;
import com.team.project.database.model.ActiveStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ProductCollectionEntityRepository extends JpaRepository<ProductCollectionEntity, UUID> {

    List<ProductCollectionEntity> findAllByOrderByUpdateTimeDesc();

    List<ProductCollectionEntity> findAllByStatusOrderByUpdateTimeDesc(ActiveStatus status);
}

