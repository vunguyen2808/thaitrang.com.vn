package com.team.project.enpoint.response;

import com.fasterxml.jackson.annotation.JsonProperty;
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
public class FileMetaInfo extends AbstractJsonSerializable {
    private UUID id;
    private String fileName;
    private String accessKey;
    private String contentType;
    private long fileSize;
    private Instant createdDate;

    @JsonProperty
    public String getViewUrl() {
        return "/file/" + id + "/" + accessKey + "/view";
    }

    @JsonProperty
    public String getDownloadUrl() {
        return "/file/" + id + "/" + accessKey + "/download";
    }

    public static FileMetaInfo from(FileMetaEntity entity) {
        if (entity == null) {
            return null;
        }
        return new FileMetaInfo(
                entity.getId(),
                entity.getFileName(),
                entity.getAccessKey(),
                entity.getContentType(),
                entity.getFileSize(),
                entity.getCreateTime());
    }
}
