package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.ProductCategoryEntity;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
public class ProductCategoryInfo extends AbstractAuditingDto {
    private UUID id;
    private String nameVI;
    private String nameEN;
    private List<ProductSubCategoryInfo> subCategories;

    public static ProductCategoryInfo from(ProductCategoryEntity entity) {
        if (entity == null) {
            return null;
        }
        ProductCategoryInfo dto = new ProductCategoryInfo();
        dto.setId(entity.getId());
        dto.setNameVI(entity.getNameVI());
        dto.setNameEN(entity.getNameEN());
        if (entity.getSubCategories() != null) {
            dto.setSubCategories(entity.getSubCategories().stream().map(ProductSubCategoryInfo::from).toList());
        }
        dto.setCreatedDate(entity.getCreateTime());
        dto.setLastModifiedDate(entity.getUpdateTime());
        return dto;
    }
}
