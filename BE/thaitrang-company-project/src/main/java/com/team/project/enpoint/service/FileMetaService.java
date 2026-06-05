package com.team.project.enpoint.service;

import com.team.project.database.entity.FileMetaEntity;
import com.team.project.database.service.FileMetaEntityService;
import com.team.project.enpoint.request.FileMetaCreateForm;
import com.team.project.enpoint.response.FileMetaData;
import com.team.project.enpoint.response.FileMetaInfo;
import com.team.project.lib.rest.RestException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Slf4j
@Service
public class FileMetaService {
    private final FileMetaEntityService fileMetaEntityService;

    public FileMetaService(FileMetaEntityService fileMetaEntityService) {
        this.fileMetaEntityService = fileMetaEntityService;
    }

    public FileMetaInfo create(FileMetaCreateForm form) {
        FileMetaEntity entity = fileMetaEntityService.create(form);
        return FileMetaInfo.from(entity);
    }

    public FileMetaInfo getFileMetaInfo(UUID id, String accessKey) {
        return fileMetaEntityService.findByIdAndAccessKey(id, accessKey)
                .map(FileMetaInfo::from)
                .orElseThrow(() -> RestException.notFound("Exception.FileNotFound"));
    }

    @Transactional
    public FileMetaData getFileMetaData(UUID id, String accessKey) {
        return fileMetaEntityService.findByIdAndAccessKey(id, accessKey)
                .map(FileMetaData::from)
                .orElseThrow(() -> RestException.notFound("Exception.FileNotFound"));
    }

    public FileMetaInfo deleteFile(UUID id, String accessKey) {
        FileMetaEntity entity = fileMetaEntityService.delete(id, accessKey);
        return FileMetaInfo.from(entity);
    }

    public MediaType parseMediaType(String contentType) {
        try {
            return MediaType.parseMediaType(contentType);
        } catch (Exception e) {
            return MediaType.APPLICATION_OCTET_STREAM;
        }
    }
}
