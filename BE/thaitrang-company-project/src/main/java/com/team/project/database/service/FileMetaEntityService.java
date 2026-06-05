package com.team.project.database.service;

import com.team.project.config.AppProperties;
import com.team.project.database.entity.FileMetaEntity;
import com.team.project.database.repository.FileMetaEntityRepository;
import com.team.project.enpoint.request.FileMetaCreateForm;
import com.team.project.lib.generate.RandomUtil;
import com.team.project.lib.rest.ResourceUtil;
import com.team.project.lib.rest.RestException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.nio.file.Path;
import java.util.Base64;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

@Slf4j
@Service
public class FileMetaEntityService extends AbstractEntityService<FileMetaEntityRepository, FileMetaEntity, UUID> {
    private final AppProperties appProperties;

    public FileMetaEntityService(FileMetaEntityRepository repository, AppProperties appProperties) {
        super(repository);
        this.appProperties = appProperties;
    }

    @Transactional
    public FileMetaEntity create(FileMetaCreateForm form) {
        FileMetaEntity entity = new FileMetaEntity();
        entity.setFileName(form.getFileName());
        entity.setContentType(form.getContentType());
        entity.setContentBytes(Base64.getDecoder().decode(form.getContentBase64()));
        entity.setAccessKey(RandomUtil.randomAlphaNumericString(16));
        saveFileMetaContent(entity.getAccessKey(), Base64.getDecoder().decode(form.getContentBase64()));
        repository.save(entity);
        return entity;
    }

    @Transactional
    public FileMetaEntity delete(UUID id, String accessKey) {
        FileMetaEntity entity = repository.findByIdAndAccessKey(id, accessKey)
                .orElseThrow(() -> RestException.badRequest("File not found"));
        repository.delete(entity);
        return entity;
    }

    public Optional<FileMetaEntity> findByIdAndAccessKey(UUID id, String accessKey) {
        return repository.findByIdAndAccessKey(id, accessKey);
    }

    public Path getFileMetaBin(String accessKey) {
        return appProperties.getStorage().resolve("files").resolve(accessKey + ".bin").normalize();
    }

    public Optional<byte[]> getFileMetaContent(String accessKey) {
        Path path = getFileMetaBin(accessKey);
        return ResourceUtil.readFile(path);
    }

    public void saveFileMetaContent(String accessKey, byte[] content) {
        Path path = getFileMetaBin(accessKey);
        try {
            ResourceUtil.writeFile(path, content);
        } catch (IOException e) {
            throw RestException.internalServerError("Failed to write file content");
        }
    }

    public long countSizeAll() {
        return repository.countSizeAll();
    }

    public long countSizeByIds(Set<UUID> collect) {
        if (collect == null || collect.isEmpty())
            return 0;
        return repository.countSizeByIds(collect);
    }
}
