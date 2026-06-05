package com.team.project.database.entity;

import com.team.project.database.model.ActiveStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;
import java.util.UUID;

@Entity
@Getter
@Setter
@Table(name = "tbl_post_category")
public class PostCategoryEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "name_vi", nullable = false, length = 200)
    private String nameVI;

    @Column(name = "name_en", nullable = false, length = 200)
    private String nameEN;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 50)
    private ActiveStatus status;

    @OneToMany(mappedBy = "category", orphanRemoval = true)
    private Set<PostEntity> posts;
}


