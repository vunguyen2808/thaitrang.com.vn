package com.team.project.database.entity;

import com.team.project.database.model.ActiveStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Entity
@Getter
@Setter
@Table(name = "tbl_product")
public class ProductEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "name_vi", length = 200, nullable = false)
    private String nameVI;

    @Column(name = "name_en", length = 200, nullable = false)
    private String nameEN;

    @Column(name = "introduce_vi", length = 200)
    private String introduceVI;

    @Column(name = "introduce_en", length = 200)
    private String introduceEN;

    @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "description_id")
    private ProductDescriptionEntity description;

    @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "information_id")
    private ProductInformationEntity information;

    @Column(name = "price")
    private long price;

    @Column(name = "original_price")
    private long originalPrice;

    @Column(name = "discount")
    private long discount;

    @Column(name = "trending")
    private boolean trending;

    @Column(name = "new_arrival")
    private boolean newArrival;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", length = 50, nullable = false)
    private ActiveStatus status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sub_category_id")
    private ProductSubCategoryEntity subCategory;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "collection_id")
    private ProductCollectionEntity collection;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<ProductFileEntity> files = new HashSet<>();

    @Column(name = "file_count")
    private int fileCount;
}


