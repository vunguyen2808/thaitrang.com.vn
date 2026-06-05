package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.ProductCollectionEntity;
import com.team.project.database.model.ActiveStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class ProductCollectionView extends AbstractAuditingDto {
    private UUID id;
    private String nameVI;
    private String nameEN;
    private ActiveStatus status;
    private FileMetaInfo file;

    public static ProductCollectionView from(ProductCollectionEntity entity) {
        if (entity == null) {
            return null;
        }
        ProductCollectionView dto = new ProductCollectionView();
        dto.setId(entity.getId());
        dto.setNameVI(entity.getNameVI());
        dto.setNameEN(entity.getNameEN());
        dto.setStatus(entity.getStatus());
        dto.setFile(FileMetaInfo.from(entity.getFile()));
        dto.setCreatedDate(entity.getCreateTime());
        dto.setLastModifiedDate(entity.getUpdateTime());
        return dto;
    }
}
