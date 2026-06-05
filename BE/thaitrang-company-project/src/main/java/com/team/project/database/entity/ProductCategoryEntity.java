package com.team.project.database.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;
import java.util.UUID;

@Entity
@Getter
@Setter
@Table(name = "tbl_product_category")
public class ProductCategoryEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "name_vi", nullable = false, length = 200)
    private String nameVI;

    @Column(name = "name_en", nullable = false, length = 200)
    private String nameEN;

    @OneToMany(mappedBy = "category")
    private Set<ProductSubCategoryEntity> subCategories;
}


