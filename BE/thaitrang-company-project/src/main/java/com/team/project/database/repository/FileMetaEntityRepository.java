package com.team.project.database.repository;

import com.team.project.database.entity.FileMetaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Collection;
import java.util.Optional;
import java.util.UUID;

public interface FileMetaEntityRepository extends JpaRepository<FileMetaEntity, UUID> {

    Optional<FileMetaEntity> findByIdAndAccessKey(UUID id, String accessKey);

    @Query(value = "SELECT sum(length(content_bytes)) FROM tbl_file_meta", nativeQuery = true)
    long countSizeAll();

    @Query(value = "SELECT sum(length(f.content_bytes)) FROM tbl_file_meta f WHERE f.id IN :setIds", nativeQuery = true)
    long countSizeByIds(Collection<UUID> setIds);
}
