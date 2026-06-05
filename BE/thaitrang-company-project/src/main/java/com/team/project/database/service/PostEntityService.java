package com.team.project.database.service;

import com.team.project.database.dto.PostDto;
import com.team.project.database.entity.FileMetaEntity;
import com.team.project.database.entity.PostCategoryEntity;
import com.team.project.database.entity.PostEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.repository.FileMetaEntityRepository;
import com.team.project.database.repository.PostCategoryEntityRepository;
import com.team.project.database.repository.PostEntityRepository;
import com.team.project.database.util.ImageCompressor;
import com.team.project.enpoint.request.FileMetaCreateForm;
import com.team.project.enpoint.request.PostCreateForm;
import com.team.project.enpoint.request.PostUpdateForm;
import com.team.project.enpoint.response.PostInfo;
import com.team.project.lib.generate.RandomUtil;
import com.team.project.lib.rest.RestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Base64;
import java.util.List;
import java.util.UUID;

@Service
public class PostEntityService extends AbstractEntityService<PostEntityRepository, PostEntity, UUID> {
    private final PostCategoryEntityRepository postCategoryEntityRepository;
    private final FileMetaEntityRepository fileMetaEntityRepository;

    public PostEntityService(PostEntityRepository repository, PostCategoryEntityRepository postCategoryEntityRepository, FileMetaEntityRepository fileMetaEntityRepository) {
        super(repository);
        this.postCategoryEntityRepository = postCategoryEntityRepository;
        this.fileMetaEntityRepository = fileMetaEntityRepository;
    }

    @Transactional
    public PostEntity create(PostCreateForm form) {
        PostCategoryEntity category = postCategoryEntityRepository.findById(form.getPostCategoryId())
                .orElseThrow(() -> RestException.badRequest("Exception.PostCategoryNotFound"));
        PostEntity entity = new PostEntity();
        entity.setTitleVI(form.getTitleVI());
        entity.setTitleEN(form.getTitleEN());
        entity.setDescriptionVI(form.getDescriptionVI());
        entity.setDescriptionEN(form.getDescriptionEN());
        entity.setContentVI(form.getContentVI());
        entity.setContentEN(form.getContentEN());
        entity.setStatus(ActiveStatus.ACTIVE);
        entity.setPopular(form.isPopular());
        entity.setFile(newFileMetaEntity(form.getFile()));
        entity.setCategory(category);
        return repository.save(entity);
    }

    @Transactional
    public PostEntity update(UUID id, PostUpdateForm form) {
        PostCategoryEntity category = postCategoryEntityRepository.findById(form.getPostCategoryId())
                .orElseThrow(() -> RestException.badRequest("Exception.PostCategoryNotFound"));
        PostEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostNotFound"));
        entity.setTitleVI(form.getTitleVI());
        entity.setTitleEN(form.getTitleEN());
        entity.setDescriptionVI(form.getDescriptionVI());
        entity.setDescriptionEN(form.getDescriptionEN());
        entity.setContentVI(form.getContentVI());
        entity.setContentEN(form.getContentEN());
        entity.setStatus(form.getStatus());
        entity.setPopular(form.isPopular());
        entity.setCategory(category);
        return repository.save(entity);
    }

    @Transactional
    public PostEntity updateStatus(UUID id, ActiveStatus status) {
        PostEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostNotFound"));
        entity.setStatus(status);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public PostEntity updatePostPopular(UUID id, boolean popular) {
        PostEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostNotFound"));
        entity.setPopular(popular);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public PostEntity replaceFile(UUID id, FileMetaCreateForm file) {
        PostEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostNotFound"));
        entity.setFile(newFileMetaEntity(file));
        repository.save(entity);
        return entity;
    }

    @Transactional
    public PostEntity delete(UUID id) {
        PostEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.PostNotFound"));
        repository.delete(entity);
        return entity;
    }

    public List<PostDto> findAllDto() {
        return repository.findAllDto();
    }

    public List<PostInfo> findAllInfoByStatus() {
        return repository.findAllInfoByStatus(ActiveStatus.ACTIVE);
    }

    public List<PostInfo> findAllInfoByCategoryIdAndStatus(UUID categoryId) {
        return repository.findAllInfoByCategory_IdAndStatus(categoryId, ActiveStatus.ACTIVE);
    }

    private FileMetaEntity newFileMetaEntity(FileMetaCreateForm form) {
        byte[] processedBytes = Base64.getDecoder().decode(form.getContentBase64());

        if (form.getContentType().startsWith("image/")) {
            processedBytes = ImageCompressor.compress(form.getContentBase64(), 1280, 0.9);
        }

        FileMetaEntity fileMeta = new FileMetaEntity();
        fileMeta.setFileName(form.getFileName());
        fileMeta.setContentBytes(processedBytes);
        fileMeta.setContentType(form.getContentType());
        fileMeta.setAccessKey(RandomUtil.randomUUIDAsBase64Url());
        return fileMetaEntityRepository.save(fileMeta);
    }
}
