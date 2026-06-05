package com.team.project.database.entity;

import com.team.project.database.model.ActiveStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Entity
@Getter
@Setter
@Table(name = "tbl_post")
public class PostEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "title_vi", nullable = false, length = 200)
    private String titleVI;

    @Column(name = "title_en", nullable = false, length = 200)
    private String titleEN;

    @Column(name = "description_vi", length = 200)
    private String descriptionVI;

    @Column(name = "description_en", length = 200)
    private String descriptionEN;

    @Column(name = "content_vi", nullable = false, columnDefinition = "text")
    private String contentVI;

    @Column(name = "content_en", nullable = false, columnDefinition = "text")
    private String contentEN;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 50)
    private ActiveStatus status;

    @Column(name = "popular")
    private boolean popular;

    @OneToOne(fetch = FetchType.LAZY, orphanRemoval = true)
    @JoinColumn(name = "file_id", nullable = false)
    private FileMetaEntity file;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "post_category_id", nullable = false)
    private PostCategoryEntity category;
}


