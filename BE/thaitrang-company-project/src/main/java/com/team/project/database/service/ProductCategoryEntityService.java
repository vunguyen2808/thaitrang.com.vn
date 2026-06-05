package com.team.project.database.service;

import com.team.project.database.entity.ProductCategoryEntity;
import com.team.project.database.repository.ProductCategoryEntityRepository;
import com.team.project.database.repository.ProductEntityRepository;
import com.team.project.database.repository.ProductSubCategoryEntityRepository;
import com.team.project.enpoint.request.ProductCategoryCreateUpdateForm;
import com.team.project.lib.rest.RestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class ProductCategoryEntityService extends AbstractEntityService<ProductCategoryEntityRepository, ProductCategoryEntity, UUID> {
    private final ProductEntityRepository productEntityRepository;
    private final ProductSubCategoryEntityRepository productSubCategoryEntityRepository;

    public ProductCategoryEntityService(ProductCategoryEntityRepository repository, ProductEntityRepository productEntityRepository, ProductSubCategoryEntityRepository productSubCategoryEntityRepository) {
        super(repository);
        this.productEntityRepository = productEntityRepository;
        this.productSubCategoryEntityRepository = productSubCategoryEntityRepository;
    }

    @Transactional
    public ProductCategoryEntity create(ProductCategoryCreateUpdateForm form) {
        ProductCategoryEntity entity = new ProductCategoryEntity();
        entity.setNameVI(form.getNameVI());
        entity.setNameEN(form.getNameEN());
        return repository.save(entity);
    }

    @Transactional
    public ProductCategoryEntity update(UUID id, ProductCategoryCreateUpdateForm form) {
        ProductCategoryEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductCategoryNotFound"));
        entity.setNameVI(form.getNameVI());
        entity.setNameEN(form.getNameEN());
        return repository.save(entity);
    }

    @Transactional
    public ProductCategoryEntity delete(UUID id) {
        ProductCategoryEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductCategoryNotFound"));
        entity.getSubCategories().forEach(subCategory -> {
            subCategory.getProducts().forEach(product -> {
                product.setSubCategory(null);
                productEntityRepository.save(product);
            });
            productSubCategoryEntityRepository.delete(subCategory);
        });
        repository.delete(entity);
        return entity;
    }

    public List<ProductCategoryEntity> findAllProductCategory() {
        return repository.findAllByOrderByUpdateTimeDesc();
    }
}
