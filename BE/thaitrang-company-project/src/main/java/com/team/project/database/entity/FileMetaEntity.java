package com.team.project.database.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@Entity
@Table(name = "tbl_file_meta")
public class FileMetaEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "file_name", nullable = false, length = 200)
    private String fileName;

    @Column(name = "content_type", length = 100)
    private String contentType;

    @Column(name = "content_bytes")
    private byte[] contentBytes;

    @Column(name = "access_key", length = 100)
    private String accessKey;

    @Column(name = "file_size")
    private long fileSize;

    @PrePersist
    @PreUpdate
    private void updateFileSize() {
        fileSize = contentBytes != null ? contentBytes.length : 0;
    }
}
