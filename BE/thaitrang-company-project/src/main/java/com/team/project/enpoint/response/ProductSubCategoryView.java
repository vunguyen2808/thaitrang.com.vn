package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.ProductSubCategoryEntity;
import com.team.project.database.model.ActiveStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class ProductSubCategoryView extends AbstractAuditingDto {
    private UUID id;
    private String nameVI;
    private String nameEN;
    private ActiveStatus status;
    private ProductCategoryInfo category;

    public static ProductSubCategoryView from(ProductSubCategoryEntity entity) {
        if (entity == null) {
            return null;
        }
        ProductSubCategoryView dto = new ProductSubCategoryView();
        dto.setId(entity.getId());
        dto.setNameVI(entity.getNameVI());
        dto.setNameEN(entity.getNameEN());
        dto.setStatus(entity.getStatus());
        dto.setCategory(ProductCategoryInfo.from(entity.getCategory()));
        dto.setCreatedDate(entity.getCreateTime());
        dto.setLastModifiedDate(entity.getUpdateTime());
        return dto;
    }
}
