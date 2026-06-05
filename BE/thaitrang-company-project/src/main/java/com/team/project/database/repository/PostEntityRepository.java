package com.team.project.database.repository;

import com.team.project.database.dto.PostDto;
import com.team.project.database.entity.PostEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.enpoint.response.PostInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.UUID;

public interface PostEntityRepository extends JpaRepository<PostEntity, UUID> {

    @Query("""
            SELECT new com.team.project.database.dto.PostDto(p.id, p.titleVI, p.titleEN, p.status, p.popular, p.category, p.createTime, p.updateTime)
            FROM PostEntity p
            ORDER BY p.createTime DESC
            """)
    List<PostDto> findAllDto();

    @Query("""
            SELECT new com.team.project.enpoint.response.PostInfo(p.id, p.titleVI, p.titleEN, p.descriptionVI, p.descriptionEN, p.popular, p.file, p.category, p.createTime, p.updateTime)
            FROM PostEntity p
            WHERE p.status = :status
            ORDER BY p.createTime DESC
            """)
    List<PostInfo> findAllInfoByStatus(ActiveStatus status);

    @Query("""
            SELECT new com.team.project.enpoint.response.PostInfo(p.id, p.titleVI, p.titleEN, p.descriptionVI, p.descriptionEN, p.popular, p.file, p.category, p.createTime, p.updateTime)
            FROM PostEntity p
            WHERE p.category.id = :categoryId AND p.status = :status
            ORDER BY p.createTime DESC
            """)
    List<PostInfo> findAllInfoByCategory_IdAndStatus(UUID categoryId, ActiveStatus status);
}

