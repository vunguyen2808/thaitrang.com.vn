package com.team.project.database.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.team.project.database.model.ImageCompressLevel;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Entity
@Getter
@Setter
@Table(name = "tbl_product_file_detail")
public class ProductFileDetailEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Enumerated(EnumType.STRING)
    @Column(name = "compress_level", length = 50, nullable = false)
    private ImageCompressLevel compressLevel;

    @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "file_id", nullable = false)
    private FileMetaEntity file;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_file_id", nullable = false)
    private ProductFileEntity productFile;

    @JsonProperty
    public String getViewUrl() {
        return "/file/" + file.getId() + "/" + file.getAccessKey() + "/view";
    }

    @JsonProperty
    public String getDownloadUrl() {
        return "/file/" + file.getId() + "/" + file.getAccessKey() + "/download";
    }
}


