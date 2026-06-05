package com.team.project.database.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Entity
@Getter
@Setter
@Table(name = "tbl_product_description")
public class ProductDescriptionEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "content_vi", columnDefinition = "text")
    private String contentVI;

    @Column(name = "content_en", columnDefinition = "text")
    private String contentEN;
}


