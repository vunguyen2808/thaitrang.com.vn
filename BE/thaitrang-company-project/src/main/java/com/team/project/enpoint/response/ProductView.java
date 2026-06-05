package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.ProductEntity;
import com.team.project.database.model.ActiveStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
public class ProductView extends AbstractAuditingDto {
    private UUID id;
    private String nameVI;
    private String nameEN;
    private String introduceVI;
    private String introduceEN;
    private String descriptionVI;
    private String descriptionEN;
    private String informationVI;
    private String informationEN;
    private long price;
    private long originalPrice;
    private long discount;
    private boolean trending;
    private boolean newArrival;
    private ActiveStatus status;
    private ProductSubCategoryInfo category;
    private ProductCollectionInfo collection;
    private List<ProductFileInfo> files;

    public static ProductView from(ProductEntity entity) {
        if (entity == null) {
            return null;
        }
        ProductView dto = new ProductView();
        dto.setId(entity.getId());
        dto.setNameVI(entity.getNameVI());
        dto.setNameEN(entity.getNameEN());
        dto.setIntroduceVI(entity.getIntroduceVI());
        dto.setIntroduceEN(entity.getIntroduceEN());
        if (entity.getDescription() != null) {
            dto.setDescriptionVI(entity.getDescription().getContentVI());
            dto.setDescriptionEN(entity.getDescription().getContentEN());
        }
        if (entity.getInformation() != null) {
            dto.setInformationVI(entity.getInformation().getContentVI());
            dto.setInformationEN(entity.getInformation().getContentEN());
        }
        dto.setPrice(entity.getPrice());
        dto.setOriginalPrice(entity.getOriginalPrice());
        dto.setDiscount(entity.getDiscount());
        dto.setTrending(entity.isTrending());
        dto.setNewArrival(entity.isNewArrival());
        dto.setStatus(entity.getStatus());

        if (entity.getSubCategory() != null) {
            dto.setCategory(ProductSubCategoryInfo.from(entity.getSubCategory()));
        }
        if (entity.getCollection() != null) {
            dto.setCollection(ProductCollectionInfo.from(entity.getCollection()));
        }
        if (entity.getFiles() != null) {
            dto.setFiles(entity.getFiles().stream().map(ProductFileInfo::from).toList());
        }

        dto.setCreatedDate(entity.getCreateTime());
        dto.setLastModifiedDate(entity.getUpdateTime());
        return dto;
    }
}
