package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.ProductFileEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.ProductFileType;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
public class ProductFileInfo extends AbstractAuditingDto {
    private UUID id;
    private String fileName;
    private ActiveStatus status;
    private ProductFileType type;
    private List<ProductFileDetailInfo> fileDetails;

    public static ProductFileInfo from(ProductFileEntity entity) {
        if (entity == null) {
            return null;
        }
        ProductFileInfo dto = new ProductFileInfo();
        dto.setId(entity.getId());
        dto.setFileName(entity.getFileName());
        dto.setStatus(entity.getStatus());
        dto.setType(entity.getType());
        dto.setFileDetails(entity.getFileDetails().stream().map(ProductFileDetailInfo::from).toList());
        dto.setCreatedDate(entity.getCreateTime());
        dto.setLastModifiedDate(entity.getUpdateTime());
        return dto;
    }
}
