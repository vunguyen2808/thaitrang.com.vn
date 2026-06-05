package com.team.project.database.service;

import com.team.project.database.entity.PurchaseEntity;
import com.team.project.database.model.PurchaseStatus;
import com.team.project.database.repository.PurchaseEntityRepository;
import com.team.project.enpoint.request.PurchaseCreateUpdateForm;
import com.team.project.lib.rest.RestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class PurchaseEntityService extends AbstractEntityService<PurchaseEntityRepository, PurchaseEntity, UUID> {

    public PurchaseEntityService(PurchaseEntityRepository repository) {
        super(repository);
    }

    @Transactional
    public PurchaseEntity create(PurchaseCreateUpdateForm request) {
        PurchaseEntity entity = new PurchaseEntity();
        entity.setCustomerName(request.getCustomerName());
        entity.setCustomerEmail(request.getCustomerEmail());
        entity.setCustomerPhone(request.getCustomerPhone());
        entity.setCustomerAddress(request.getCustomerAddress());
        entity.setNote(request.getNote());
        entity.setStatus(PurchaseStatus.PENDING);
        return repository.save(entity);
    }

    @Transactional
    public PurchaseEntity update(UUID id, PurchaseCreateUpdateForm request) {
        PurchaseEntity purchase = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PurchaseNotFound"));
        purchase.setCustomerName(request.getCustomerName());
        purchase.setCustomerEmail(request.getCustomerEmail());
        purchase.setCustomerPhone(request.getCustomerPhone());
        purchase.setCustomerAddress(request.getCustomerAddress());
        purchase.setNote(request.getNote());
        return repository.save(purchase);
    }

    @Transactional
    public PurchaseEntity updateStatus(UUID id, PurchaseStatus status) {
        PurchaseEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PurchaseNotFound"));
        entity.setStatus(status);
        return repository.save(entity);
    }

    @Transactional
    public PurchaseEntity delete(UUID id) {
        PurchaseEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PurchaseNotFound"));
        repository.delete(entity);
        return entity;
    }

    public List<PurchaseEntity> findAll() {
        return repository.findAllByOrderByUpdateTimeDesc();
    }

    public List<PurchaseEntity> findByCustomerPhone(String phone) {
        return repository.findByCustomerPhoneOrderByCreateTimeDesc(phone);
    }
}
