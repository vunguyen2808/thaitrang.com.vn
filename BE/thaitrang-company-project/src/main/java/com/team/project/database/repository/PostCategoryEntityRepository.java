package com.team.project.database.repository;

import com.team.project.database.entity.PostCategoryEntity;
import com.team.project.database.entity.ProductCategoryEntity;
import com.team.project.database.model.ActiveStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PostCategoryEntityRepository extends JpaRepository<PostCategoryEntity, UUID> {

    List<PostCategoryEntity> findAllByOrderByUpdateTimeDesc();

    List<PostCategoryEntity> findAllByStatusOrderByUpdateTimeDesc(ActiveStatus status);
}

