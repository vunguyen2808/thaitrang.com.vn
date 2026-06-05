package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.ProductFileDetailEntity;
import com.team.project.database.model.ImageCompressLevel;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class ProductFileDetailInfo extends AbstractAuditingDto {
    private UUID id;
    private String viewUrl;
    private String downloadUrl;
    private ImageCompressLevel compressLevel;

    public static ProductFileDetailInfo from(ProductFileDetailEntity entity) {
        if (entity == null) {
            return null;
        }
        ProductFileDetailInfo dto = new ProductFileDetailInfo();
        dto.setId(entity.getId());
        dto.setViewUrl(entity.getViewUrl());
        dto.setDownloadUrl(entity.getDownloadUrl());
        dto.setCompressLevel(entity.getCompressLevel());
        dto.setCreatedDate(entity.getCreateTime());
        dto.setLastModifiedDate(entity.getUpdateTime());
        return dto;
    }
}
