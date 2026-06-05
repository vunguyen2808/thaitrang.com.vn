package com.team.project.database.service;

import com.team.project.database.entity.*;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.repository.ProductCollectionEntityRepository;
import com.team.project.database.repository.ProductEntityRepository;
import com.team.project.database.repository.ProductSubCategoryEntityRepository;
import com.team.project.enpoint.request.ProductCreateUpdateForm;
import com.team.project.lib.rest.RestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class ProductEntityService extends AbstractEntityService<ProductEntityRepository, ProductEntity, UUID> {
    private final ProductSubCategoryEntityRepository productSubCategoryEntityRepository;
    private final ProductCollectionEntityRepository productCollectionEntityRepository;

    public ProductEntityService(ProductEntityRepository repository, ProductSubCategoryEntityRepository productSubCategoryEntityRepository, ProductCollectionEntityRepository productCollectionEntityRepository) {
        super(repository);
        this.productSubCategoryEntityRepository = productSubCategoryEntityRepository;
        this.productCollectionEntityRepository = productCollectionEntityRepository;
    }

    @Transactional
    public ProductEntity create(ProductCreateUpdateForm form) {
        ProductSubCategoryEntity subCategory = null;
        if (form.getSubCategoryId() != null) {
            subCategory = productSubCategoryEntityRepository.findById(form.getSubCategoryId())
                    .orElseThrow(() -> RestException.badRequest("Exception.ProductCategoryNotFound"));
        }

        ProductCollectionEntity collection = null;
        if (form.getCollectionId() != null) {
            collection = productCollectionEntityRepository.findById(form.getCollectionId())
                    .orElseThrow(() -> RestException.badRequest("Exception.ProductCollectionNotFound"));
        }

        ProductEntity entity = new ProductEntity();
        entity.setNameVI(form.getNameVI());
        entity.setNameEN(form.getNameEN());
        entity.setIntroduceVI(form.getIntroduceVI());
        entity.setIntroduceEN(form.getIntroduceEN());

        ProductDescriptionEntity description = new ProductDescriptionEntity();
        description.setContentVI(form.getDescriptionVI());
        description.setContentEN(form.getDescriptionEN());
        entity.setDescription(description);

        ProductInformationEntity information = new ProductInformationEntity();
        information.setContentVI(form.getInformationVI());
        information.setContentEN(form.getInformationEN());
        entity.setInformation(information);

        entity.setPrice(form.getPrice());
        entity.setOriginalPrice(form.getOriginalPrice());
        entity.setDiscount(form.getDiscount());
        entity.setTrending(form.isTrending());
        entity.setNewArrival(form.isNewArrival());
        entity.setStatus(ActiveStatus.ACTIVE);
        entity.setSubCategory(subCategory);
        entity.setCollection(collection);
        entity.setFileCount(0);
        return repository.save(entity);
    }

    @Transactional
    public ProductEntity update(UUID id, ProductCreateUpdateForm form) {
        ProductSubCategoryEntity subCategory = null;
        if (form.getSubCategoryId() != null) {
            subCategory = productSubCategoryEntityRepository.findById(form.getSubCategoryId())
                    .orElseThrow(() -> RestException.badRequest("Exception.ProductCategoryNotFound"));
        }

        ProductCollectionEntity collection = null;
        if (form.getCollectionId() != null) {
            collection = productCollectionEntityRepository.findById(form.getCollectionId())
                    .orElseThrow(() -> RestException.badRequest("Exception.ProductCollectionNotFound"));
        }

        ProductEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductNotFound"));
        entity.setNameVI(form.getNameVI());
        entity.setNameEN(form.getNameEN());
        entity.setIntroduceVI(form.getIntroduceVI());
        entity.setIntroduceEN(form.getIntroduceEN());

        ProductDescriptionEntity description;
        if (entity.getDescription() != null) {
            description = entity.getDescription();
        } else {
            description = new ProductDescriptionEntity();
        }
        description.setContentVI(form.getDescriptionVI());
        description.setContentEN(form.getDescriptionEN());
        entity.setDescription(description);

        ProductInformationEntity information;
        if (entity.getInformation() != null) {
            information = entity.getInformation();
        } else {
            information = new ProductInformationEntity();
        }
        information.setContentVI(form.getInformationVI());
        information.setContentEN(form.getInformationEN());
        entity.setInformation(information);

        entity.setPrice(form.getPrice());
        entity.setOriginalPrice(form.getOriginalPrice());
        entity.setDiscount(form.getDiscount());
        entity.setTrending(form.isTrending());
        entity.setNewArrival(form.isNewArrival());
        entity.setStatus(form.getStatus());
        entity.setSubCategory(subCategory);
        entity.setCollection(collection);
        return repository.save(entity);
    }

    @Transactional
    public ProductEntity updateStatus(UUID id, ActiveStatus status) {
        ProductEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductNotFound"));
        entity.setStatus(status);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public ProductEntity updateTrending(UUID id, boolean trending) {
        ProductEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductNotFound"));
        entity.setTrending(trending);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public ProductEntity updateNewArrival(UUID id, boolean newArrival) {
        ProductEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductNotFound"));
        entity.setNewArrival(newArrival);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public ProductEntity delete(UUID id) {
        ProductEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductNotFound"));
        repository.delete(entity);
        return entity;
    }

    public List<ProductEntity> findAll() {
        return repository.findAllByOrderByUpdateTimeDesc();
    }

    public List<ProductEntity> findAllInfoByStatus() {
        return repository.findAllByStatusOrderByUpdateTimeDesc(ActiveStatus.ACTIVE);
    }

    public List<ProductEntity> findAllInfoByCollectionIdAndStatus(UUID collectionId, ActiveStatus status) {
        return repository.findAllByCollection_IdAndStatusOrderByUpdateTimeDesc(collectionId, status);
    }

    public List<ProductEntity> findAllInfoBySubCategoryIdAndStatus(UUID subcategoryId, ActiveStatus status) {
        return repository.findAllBySubCategory_IdAndStatusOrderByUpdateTimeDesc(subcategoryId, status);
    }

    public List<ProductEntity> findAllInfoByNewArrivalAndStatus(boolean newArrival, ActiveStatus status) {
        return repository.findAllByNewArrivalAndStatusOrderByUpdateTimeDesc(newArrival, status);
    }

    public List<ProductEntity> findAllInfoByTrendingAndStatus(boolean trending, ActiveStatus status) {
        return repository.findAllByTrendingAndStatusOrderByUpdateTimeDesc(trending, status);
    }

    public List<ProductEntity> findAllInfoByCollectionIdAndTrendingAndStatus(UUID collectionId, boolean trending, ActiveStatus status) {
        return repository.findAllByCollection_IdAndTrendingAndStatusOrderByUpdateTimeDesc(collectionId, trending, status);
    }
}
