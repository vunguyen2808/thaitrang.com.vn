package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.ProductSubCategoryEntity;
import com.team.project.database.model.ActiveStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class ProductSubCategoryInfo extends AbstractAuditingDto {
    private UUID id;
    private String nameVI;
    private String nameEN;
    private ActiveStatus status;

    public static ProductSubCategoryInfo from(ProductSubCategoryEntity subCategory) {
        if (subCategory == null) {
            return null;
        }
        ProductSubCategoryInfo dto = new ProductSubCategoryInfo();
        dto.setId(subCategory.getId());
        dto.setNameVI(subCategory.getNameVI());
        dto.setNameEN(subCategory.getNameEN());
        dto.setStatus(subCategory.getStatus());
        dto.setCreatedDate(subCategory.getCreateTime());
        dto.setLastModifiedDate(subCategory.getUpdateTime());
        return dto;
    }
}
