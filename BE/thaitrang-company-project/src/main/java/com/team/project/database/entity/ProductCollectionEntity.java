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
@Table(name = "tbl_product_collection")
public class ProductCollectionEntity extends AbstractAuditingEntity {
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

    @OneToOne(fetch = FetchType.LAZY, orphanRemoval = true)
    @JoinColumn(name = "file_id", nullable = false)
    private FileMetaEntity file;

    @OneToMany(mappedBy = "collection")
    private Set<ProductEntity> products;
}


