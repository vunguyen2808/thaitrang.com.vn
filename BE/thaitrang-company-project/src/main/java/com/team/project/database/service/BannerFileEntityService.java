package com.team.project.database.service;

import com.team.project.database.entity.BannerFileEntity;
import com.team.project.database.entity.FileMetaEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.repository.BannerFileEntityRepository;
import com.team.project.database.repository.FileMetaEntityRepository;
import com.team.project.database.util.ImageCompressor;
import com.team.project.enpoint.request.BannerFileCreateForm;
import com.team.project.enpoint.request.BannerFileUpdateForm;
import com.team.project.enpoint.request.FileMetaCreateForm;
import com.team.project.lib.generate.RandomUtil;
import com.team.project.lib.rest.RestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class BannerFileEntityService extends AbstractEntityService<BannerFileEntityRepository, BannerFileEntity, UUID> {
    private final FileMetaEntityRepository fileMetaEntityRepository;

    public BannerFileEntityService(BannerFileEntityRepository repository, FileMetaEntityRepository fileMetaEntityRepository) {
        super(repository);
        this.fileMetaEntityRepository = fileMetaEntityRepository;
    }

    @Transactional
    public BannerFileEntity create(BannerFileCreateForm form) {
        BannerFileEntity entity = new BannerFileEntity();
        entity.setTitleVI(form.getTitleVI());
        entity.setTitleEN(form.getTitleEN());
        entity.setDescriptionVI(form.getDescriptionVI());
        entity.setDescriptionEN(form.getDescriptionEN());
        entity.setLink(form.getLink());
        entity.setStatus(ActiveStatus.ACTIVE);
        entity.setFile(newFileMetaEntity(form.getFile()));
        repository.save(entity);
        return entity;
    }

    @Transactional
    public BannerFileEntity update(UUID id, BannerFileUpdateForm form) {
        BannerFileEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.BannerFileNotFound"));
        entity.setTitleVI(form.getTitleVI());
        entity.setTitleEN(form.getTitleEN());
        entity.setDescriptionVI(form.getDescriptionVI());
        entity.setDescriptionEN(form.getDescriptionEN());
        entity.setLink(form.getLink());
        repository.save(entity);
        return entity;
    }

    @Transactional
    public BannerFileEntity updateStatus(UUID id, ActiveStatus status) {
        BannerFileEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.BannerFileNotFound"));
        entity.setStatus(status);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public BannerFileEntity replace(UUID id, FileMetaCreateForm file) {
        BannerFileEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.BannerFileNotFound"));
        entity.setFile(newFileMetaEntity(file));
        repository.save(entity);
        return entity;
    }

    @Transactional
    public BannerFileEntity delete(UUID id) {
        BannerFileEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.BannerFileNotFound"));
        repository.delete(entity);
        return entity;
    }

    public List<BannerFileEntity> findAllByStatus(ActiveStatus status) {
        return repository.findAllByStatus(status);
    }

    private FileMetaEntity newFileMetaEntity(FileMetaCreateForm form) {
        byte[] processedBytes = null;

        if (form.getContentType().startsWith("image/")) {
            processedBytes = ImageCompressor.compress(form.getContentBase64(), 1920, 0.9);
        }

        FileMetaEntity fileMeta = new FileMetaEntity();
        fileMeta.setFileName(form.getFileName());
        fileMeta.setContentBytes(processedBytes);
        fileMeta.setContentType(form.getContentType());
        fileMeta.setAccessKey(RandomUtil.randomUUIDAsBase64Url());
        return fileMetaEntityRepository.save(fileMeta);
    }
}
