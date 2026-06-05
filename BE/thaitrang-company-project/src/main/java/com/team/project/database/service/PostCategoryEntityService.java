package com.team.project.database.service;

import com.team.project.database.entity.PostCategoryEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.repository.PostCategoryEntityRepository;
import com.team.project.enpoint.request.PostCategoryCreateUpdateForm;
import com.team.project.lib.rest.RestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class PostCategoryEntityService extends AbstractEntityService<PostCategoryEntityRepository, PostCategoryEntity, UUID> {

    public PostCategoryEntityService(PostCategoryEntityRepository repository) {
        super(repository);
    }

    @Transactional
    public PostCategoryEntity create(PostCategoryCreateUpdateForm form) {
        PostCategoryEntity entity = new PostCategoryEntity();
        entity.setNameVI(form.getNameVI());
        entity.setNameEN(form.getNameEN());
        entity.setStatus(ActiveStatus.ACTIVE);
        return repository.save(entity);
    }

    @Transactional
    public PostCategoryEntity update(UUID id, PostCategoryCreateUpdateForm form) {
        PostCategoryEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostCategoryNotFound"));
        entity.setNameVI(form.getNameVI());
        entity.setNameEN(form.getNameEN());
        entity.setStatus(form.getStatus());
        return repository.save(entity);
    }

    @Transactional
    public PostCategoryEntity updateStatus(UUID id, ActiveStatus status) {
        PostCategoryEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostCategoryNotFound"));
        entity.setStatus(status);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public PostCategoryEntity delete(UUID id) {
        PostCategoryEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostCategoryNotFound"));
        repository.delete(entity);
        return entity;
    }

    public List<PostCategoryEntity> findAll() {
        return repository.findAllByOrderByUpdateTimeDesc();
    }

    public List<PostCategoryEntity> findAllByStatus(ActiveStatus status) {
        return repository.findAllByStatusOrderByUpdateTimeDesc(status);
    }
}
