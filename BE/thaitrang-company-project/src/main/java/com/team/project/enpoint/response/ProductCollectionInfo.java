package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.ProductCollectionEntity;
import com.team.project.database.model.ActiveStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class ProductCollectionInfo extends AbstractAuditingDto {
    private UUID id;
    private String nameVI;
    private String nameEN;
    private ActiveStatus status;

    public static ProductCollectionInfo from(ProductCollectionEntity entity) {
        if (entity == null) {
            return null;
        }
        ProductCollectionInfo dto = new ProductCollectionInfo();
        dto.setId(entity.getId());
        dto.setNameVI(entity.getNameVI());
        dto.setNameEN(entity.getNameEN());
        dto.setStatus(entity.getStatus());
        dto.setCreatedDate(entity.getCreateTime());
        dto.setLastModifiedDate(entity.getUpdateTime());
        return dto;
    }
}
