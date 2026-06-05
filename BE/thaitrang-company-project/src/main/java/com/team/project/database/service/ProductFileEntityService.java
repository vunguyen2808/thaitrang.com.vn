package com.team.project.database.service;

import com.team.project.database.entity.FileMetaEntity;
import com.team.project.database.entity.ProductEntity;
import com.team.project.database.entity.ProductFileDetailEntity;
import com.team.project.database.entity.ProductFileEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.ImageCompressLevel;
import com.team.project.database.model.ProductFileType;
import com.team.project.database.repository.ProductEntityRepository;
import com.team.project.database.repository.ProductFileEntityRepository;
import com.team.project.database.util.ImageCompressor;
import com.team.project.enpoint.request.FileMetaCreateForm;
import com.team.project.lib.generate.RandomUtil;
import com.team.project.lib.rest.RestException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class ProductFileEntityService extends AbstractEntityService<ProductFileEntityRepository, ProductFileEntity, UUID> {
    private final ProductEntityRepository productEntityRepository;

    public ProductFileEntityService(ProductFileEntityRepository repository, ProductEntityRepository productEntityRepository) {
        super(repository);
        this.productEntityRepository = productEntityRepository;
    }

    @Transactional
    public ProductFileEntity create(ProductFileType type, FileMetaCreateForm form, UUID productId) {
        if (!form.getContentType().startsWith("image/")) {
            throw RestException.badRequest("Exception.ProductFileImageOnly");
        }

        ProductEntity product = productEntityRepository.findById(productId)
                .orElseThrow(() -> RestException.notFound("Exception.ProductNotFound"));

        ProductFileEntity entity = new ProductFileEntity();
        entity.setFileName(form.getFileName());
        entity.setType(type);
        entity.setStatus(ActiveStatus.ACTIVE);
        entity.setProduct(product);

        entity.getFileDetails().add(compress(form, ImageCompressLevel.SOFT, entity));
        entity.getFileDetails().add(compress(form, ImageCompressLevel.MEDIUM, entity));
        entity.getFileDetails().add(compress(form, ImageCompressLevel.HARD, entity));

        repository.save(entity);

        product.setFileCount(product.getFileCount() + 1);
        productEntityRepository.save(product);

        return entity;
    }

    @Transactional
    public ProductFileEntity updateStatus(UUID id, ActiveStatus status) {
        ProductFileEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductFileNotFound"));
        entity.setStatus(status);
        repository.save(entity);
        return entity;
    }

    @Transactional
    public ProductFileEntity replaceFile(UUID id, FileMetaCreateForm form, ProductFileType type) {
        ProductFileEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductFileNotFound"));
        repository.save(entity);
        return entity;
    }

    @Transactional
    public ProductFileEntity delete(UUID id) {
        ProductFileEntity entity = repository.findById(id)
                .orElseThrow(() -> RestException.badRequest("Exception.ProductFileNotFound"));
        ProductEntity product = entity.getProduct();
        product.setFileCount(entity.getProduct().getFileCount() - 1);
        productEntityRepository.save(entity.getProduct());
        repository.delete(entity);
        return entity;
    }

    @Transactional
    public void deleteAll(UUID productId) {
        List<ProductFileEntity> list = repository.findAllByProductId(productId);
        repository.deleteAll(list);
    }

    private ProductFileDetailEntity compress(FileMetaCreateForm form, ImageCompressLevel level, ProductFileEntity productFile) {
        int targetWidth = level.getTargetWidth();
        double quality = level.getQuality();

        byte[] processedBytes = ImageCompressor.compress(form.getContentBase64(), targetWidth, quality);
        FileMetaEntity fileMetaEntity = newFileMetaEntity(form, processedBytes);

        ProductFileDetailEntity detail = new ProductFileDetailEntity();
        detail.setCompressLevel(level);
        detail.setFile(fileMetaEntity);
        detail.setProductFile(productFile);

        return detail;
    }

    private FileMetaEntity newFileMetaEntity(FileMetaCreateForm form, byte[] contentBytes) {
        FileMetaEntity fileMeta = new FileMetaEntity();
        fileMeta.setFileName(form.getFileName());
        fileMeta.setContentBytes(contentBytes);
        fileMeta.setContentType(form.getContentType());
        fileMeta.setAccessKey(RandomUtil.randomUUIDAsBase64Url());
        return fileMeta;
    }
}
