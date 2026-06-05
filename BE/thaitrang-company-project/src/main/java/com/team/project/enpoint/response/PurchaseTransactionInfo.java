package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.PurchaseTransactionEntity;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class PurchaseTransactionInfo extends AbstractAuditingDto {
    private UUID id;
    private ProductInfo product;
    private int quantity;

    public static PurchaseTransactionInfo from(PurchaseTransactionEntity entity) {
        if (entity == null) {
            return null;
        }
        PurchaseTransactionInfo info = new PurchaseTransactionInfo();
        info.setId(entity.getId());
        if (entity.getProduct() != null) {
            info.setProduct(entity.getProduct());
        }
        info.setQuantity(entity.getQuantity());
        info.setCreatedDate(entity.getCreateTime());
        info.setLastModifiedDate(entity.getUpdateTime());
        return info;
    }
}
