package com.team.project.database.entity;

import com.team.project.enpoint.response.ProductInfo;
import com.team.project.lib.convert.JsonUtil;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Entity
@Getter
@Setter
@Table(name = "tbl_purchase_transaction")
public class PurchaseTransactionEntity extends AbstractAuditingEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    @Column(name = "product", columnDefinition = "text")
    private String product;

    @Column(name = "quantity")
    private int quantity;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "purchase_id", nullable = false, updatable = false)
    private PurchaseEntity purchase;

    public ProductInfo getProduct() {
        return JsonUtil.fromJson(product, ProductInfo.class, null);
    }

    public void setProduct(ProductInfo product) {
        this.product = JsonUtil.toJson(product);
    }
}


