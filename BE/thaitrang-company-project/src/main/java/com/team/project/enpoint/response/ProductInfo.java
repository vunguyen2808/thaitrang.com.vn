package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.ProductEntity;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
public class ProductInfo extends AbstractAuditingDto {
    private UUID id;
    private String nameVI;
    private String nameEN;
    private long price;
    private long discount;
    private boolean trending;
    private boolean newArrival;
    private ProductSubCategoryInfo category;
    private ProductCollectionInfo collection;
    private List<ProductFileInfo> files;

    public static ProductInfo from(ProductEntity entity) {
        if (entity == null) {
            return null;
        }
        ProductInfo info = new ProductInfo();
        info.setId(entity.getId());
        info.setNameVI(entity.getNameVI());
        info.setNameEN(entity.getNameEN());
        info.setPrice(entity.getPrice());
        info.setDiscount(entity.getDiscount());
        info.setTrending(entity.isTrending());
        info.setNewArrival(entity.isNewArrival());
        info.setCategory(ProductSubCategoryInfo.from(entity.getSubCategory()));
        info.setCollection(ProductCollectionInfo.from(entity.getCollection()));
        info.setFiles(entity.getFiles().stream().map(ProductFileInfo::from).toList());
        info.setCreatedDate(entity.getCreateTime());
        info.setLastModifiedDate(entity.getUpdateTime());
        return info;
    }
}
