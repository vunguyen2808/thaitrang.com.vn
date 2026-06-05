package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.ProductEntity;
import com.team.project.database.model.ActiveStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class ProductBasicInfo extends AbstractAuditingDto {
    private UUID id;
    private String nameVI;
    private String nameEN;
    private long price;
    private long originalPrice;
    private long discount;
    private boolean trending;
    private boolean newArrival;
    private ActiveStatus status;
    private ProductSubCategoryInfo category;
    private ProductCollectionInfo collection;
    private int fileCount;

    public static ProductBasicInfo from(ProductEntity entity) {
        if (entity == null) {
            return null;
        }
        ProductBasicInfo info = new ProductBasicInfo();
        info.setId(entity.getId());
        info.setNameVI(entity.getNameVI());
        info.setNameEN(entity.getNameEN());
        info.setPrice(entity.getPrice());
        info.setDiscount(entity.getDiscount());
        info.setTrending(entity.isTrending());
        info.setNewArrival(entity.isNewArrival());
        info.setStatus(entity.getStatus());
        info.setCategory(ProductSubCategoryInfo.from(entity.getSubCategory()));
        info.setCollection(ProductCollectionInfo.from(entity.getCollection()));
        info.setFileCount(entity.getFileCount());
        info.setCreatedDate(entity.getCreateTime());
        info.setLastModifiedDate(entity.getUpdateTime());
        return info;
    }
}
