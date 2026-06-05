package com.team.project.database.service;

import com.team.project.database.entity.PurchaseEntity;
import com.team.project.database.entity.PurchaseTransactionEntity;
import com.team.project.database.repository.PurchaseTransactionEntityRepository;
import com.team.project.enpoint.response.ProductInfo;
import com.team.project.lib.rest.RestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class PurchaseTransactionEntityService extends AbstractEntityService<PurchaseTransactionEntityRepository, PurchaseTransactionEntity, UUID> {

    public PurchaseTransactionEntityService(PurchaseTransactionEntityRepository repository) {
        super(repository);
    }

    @Transactional
    public PurchaseTransactionEntity create(ProductInfo product, int quantity, PurchaseEntity purchase) {
        PurchaseTransactionEntity entity = new PurchaseTransactionEntity();
        entity.setProduct(product);
        entity.setQuantity(quantity);
        entity.setPurchase(purchase);
        return repository.save(entity);
    }

    @Transactional
    public PurchaseTransactionEntity update(UUID id, ProductInfo product, int quantity) {
        PurchaseTransactionEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PurchaseTransactionNotFound"));
        entity.setProduct(product);
        entity.setQuantity(quantity);
        return repository.save(entity);
    }

    @Transactional
    public PurchaseTransactionEntity delete(UUID id) {
        PurchaseTransactionEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PurchaseTransactionNotFound"));
        repository.delete(entity);
        return entity;
    }
}
