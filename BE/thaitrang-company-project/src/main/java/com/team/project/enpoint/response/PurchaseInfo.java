package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.PurchaseEntity;
import com.team.project.database.model.PurchaseStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
public class PurchaseInfo extends AbstractAuditingDto {
    private UUID id;
    private String customerName;
    private String customerEmail;
    private String customerPhone;
    private String customerAddress;
    private String note;
    private PurchaseStatus status;
    private List<PurchaseTransactionInfo> transactions;

    public static PurchaseInfo from(PurchaseEntity entity) {
        if (entity == null) {
            return null;
        }
        PurchaseInfo info = new PurchaseInfo();
        info.setId(entity.getId());
        info.setCustomerName(entity.getCustomerName());
        info.setCustomerEmail(entity.getCustomerEmail());
        info.setCustomerPhone(entity.getCustomerPhone());
        info.setCustomerAddress(entity.getCustomerAddress());
        info.setStatus(entity.getStatus());
        if (entity.getTransactions() != null) {
            info.setTransactions(entity.getTransactions().stream().map(PurchaseTransactionInfo::from).toList());
        }
        info.setNote(entity.getNote());
        info.setCreatedDate(entity.getCreateTime());
        info.setLastModifiedDate(entity.getUpdateTime());
        return info;
    }
}
