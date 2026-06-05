package com.team.project.enpoint.response;

import com.team.project.database.entity.FileMetaEntity;
import com.team.project.lib.convert.AbstractJsonSerializable;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FileMetaData extends AbstractJsonSerializable {
    private UUID id;
    private String fileName;
    private String contentType;
    private byte[] contentBytes;
    private long fileSize;
    private Instant createdDate;

    public static FileMetaData from(FileMetaEntity entity) {
        if (entity == null) {
            return null;
        }
        return new FileMetaData(
                entity.getId(),
                entity.getFileName(),
                entity.getContentType(),
                entity.getContentBytes(),
                entity.getFileSize(),
                entity.getCreateTime());
    }
}
