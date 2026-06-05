package com.team.project.database.service;

import com.team.project.database.entity.FileMetaEntity;
import com.team.project.database.entity.ProductCollectionEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.repository.FileMetaEntityRepository;
import com.team.project.database.repository.ProductCollectionEntityRepository;
import com.team.project.database.repository.ProductEntityRepository;
import com.team.project.database.util.ImageCompressor;
import com.team.project.enpoint.request.FileMetaCreateForm;
import com.team.project.enpoint.request.ProductCollectionCreateUpdateForm;
import com.team.project.lib.generate.RandomUtil;
import com.team.project.lib.rest.RestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class ProductCollectionEntityService extends AbstractEntityService<ProductCollectionEntityRepository, ProductCollectionEntity, UUID> {
    private final ProductEntityRepository productEntityRepository;
    private final FileMetaEntityRepository fileMetaEntityRepository;

    public ProductCollectionEntityService(ProductCollectionEntityRepository repository, ProductEntityRepository productEntityRepository, FileMetaEntityRepository fileMetaEntityRepository) {
        super(repository);
        this.productEntityRepository = productEntityRepository;
        this.fileMetaEntityRepository = fileMetaEntityRepository;
    }

    @Transactional
    public ProductCollectionEntity create(ProductCollectionCreateUpdateForm form) {
        ProductCollectionEntity entity = new ProductCollectionEntity();
        entity.setNameVI(form.getNameVI());
        entity.setNameEN(form.getNameEN());
        entity.setStatus(ActiveStatus.ACTIVE);
        entity.setFile(newFileMetaEntity(form.getFile()));
        return repository.save(entity);
    }

    @Transactional
    public ProductCollectionEntity update(UUID id, ProductCollectionCreateUpdateForm form) {
        ProductCollectionEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductCollectionNotFound"));
        entity.setNameVI(form.getNameVI());
        entity.setNameEN(form.getNameEN());
        entity.setStatus(form.getStatus());
        return repository.save(entity);
    }

    @Transactional
    public ProductCollectionEntity updateStatus(UUID id, ActiveStatus status) {
        ProductCollectionEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductCollectionNotFound"));
        entity.setStatus(status);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public ProductCollectionEntity replace(UUID id, FileMetaCreateForm file) {
        ProductCollectionEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductCollectionNotFound"));
        entity.setFile(newFileMetaEntity(file));
        repository.save(entity);
        return entity;
    }

    @Transactional
    public ProductCollectionEntity delete(UUID id) {
        ProductCollectionEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductCollectionNotFound"));
        entity.getProducts().forEach(product -> {
            product.setCollection(null);
            productEntityRepository.save(product);
        });
        repository.delete(entity);
        return entity;
    }

    public List<ProductCollectionEntity> findAll() {
        return repository.findAllByOrderByUpdateTimeDesc();
    }

    public List<ProductCollectionEntity> findAllByStatus(ActiveStatus status) {
        return repository.findAllByStatusOrderByUpdateTimeDesc(status);
    }

    private FileMetaEntity newFileMetaEntity(FileMetaCreateForm form) {
        byte[] processedBytes = null;

        if (form.getContentType().startsWith("image/")) {
            processedBytes = ImageCompressor.compress(form.getContentBase64(), 640, 0.9);
        }

        FileMetaEntity fileMeta = new FileMetaEntity();
        fileMeta.setFileName(form.getFileName());
        fileMeta.setContentBytes(processedBytes);
        fileMeta.setContentType(form.getContentType());
        fileMeta.setAccessKey(RandomUtil.randomUUIDAsBase64Url());
        return fileMetaEntityRepository.save(fileMeta);
    }
}
