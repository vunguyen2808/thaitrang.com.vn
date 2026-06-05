package com.team.project.database.service;

import com.team.project.database.entity.ProductCategoryEntity;
import com.team.project.database.entity.ProductSubCategoryEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.repository.ProductCategoryEntityRepository;
import com.team.project.database.repository.ProductEntityRepository;
import com.team.project.database.repository.ProductSubCategoryEntityRepository;
import com.team.project.enpoint.request.ProductSubCategoryCreateUpdateForm;
import com.team.project.lib.rest.RestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class ProductSubCategoryEntityService extends AbstractEntityService<ProductSubCategoryEntityRepository, ProductSubCategoryEntity, UUID> {
    private final ProductEntityRepository productEntityRepository;
    private final ProductCategoryEntityRepository productCategoryEntityRepository;

    public ProductSubCategoryEntityService(ProductSubCategoryEntityRepository repository, ProductEntityRepository productEntityRepository, ProductCategoryEntityRepository productCategoryEntityRepository) {
        super(repository);
        this.productEntityRepository = productEntityRepository;
        this.productCategoryEntityRepository = productCategoryEntityRepository;
    }

    @Transactional
    public ProductSubCategoryEntity create(ProductSubCategoryCreateUpdateForm form) {
        ProductCategoryEntity category = productCategoryEntityRepository.findById(form.getCategoryId())
                .orElseThrow(() -> RestException.notFound("Exception.ProductCategoryNotFound"));
        ProductSubCategoryEntity entity = new ProductSubCategoryEntity();
        entity.setNameVI(form.getNameVI());
        entity.setNameEN(form.getNameEN());
        entity.setStatus(ActiveStatus.ACTIVE);
        entity.setCategory(category);
        return repository.save(entity);
    }

    @Transactional
    public ProductSubCategoryEntity update(UUID id, ProductSubCategoryCreateUpdateForm form) {
        ProductCategoryEntity category = productCategoryEntityRepository.findById(form.getCategoryId())
                .orElseThrow(() -> RestException.notFound("Exception.ProductCategoryNotFound"));
        ProductSubCategoryEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductSubCategoryNotFound"));
        entity.setNameVI(form.getNameVI());
        entity.setNameEN(form.getNameEN());
        entity.setCategory(category);
        entity.setStatus(form.getStatus());
        return repository.save(entity);
    }

    @Transactional
    public ProductSubCategoryEntity updateStatus(UUID id, ActiveStatus status) {
        ProductSubCategoryEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductSubCategoryNotFound"));
        entity.setStatus(status);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public ProductSubCategoryEntity delete(UUID id) {
        ProductSubCategoryEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductSubCategoryNotFound"));
        entity.getProducts().forEach(product -> {
            product.setSubCategory(null);
            productEntityRepository.save(product);
        });
        repository.delete(entity);
        return entity;
    }

    public List<ProductSubCategoryEntity> findAll() {
        return repository.findAllByOrderByUpdateTimeDesc();
    }

    public List<ProductSubCategoryEntity> findAllByStatus(ActiveStatus status) {
        return repository.findAllByStatusOrderByUpdateTimeDesc(status);
    }
}
