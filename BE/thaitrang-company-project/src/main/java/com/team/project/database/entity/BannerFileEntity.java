package com.team.project.database.entity;

import com.team.project.database.model.ActiveStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Entity
@Getter
@Setter
@Table(name = "tbl_banner_file")
public class BannerFileEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "title_vi", nullable = false, length = 200)
    private String titleVI;

    @Column(name = "title_en", nullable = false, length = 200)
    private String titleEN;

    @Column(name = "description_vi", length = 2000)
    private String descriptionVI;

    @Column(name = "description_en", length = 2000)
    private String descriptionEN;

    @Column(name = "link", length = 200)
    private String link;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 50)
    private ActiveStatus status;

    @OneToOne(fetch = FetchType.LAZY, orphanRemoval = true)
    @JoinColumn(name = "file_id", nullable = false)
    private FileMetaEntity file;
}


