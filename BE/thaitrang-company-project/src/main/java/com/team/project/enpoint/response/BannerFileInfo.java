package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.BannerFileEntity;
import com.team.project.database.model.ActiveStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class BannerFileInfo extends AbstractAuditingDto {
    private UUID id;
    private String titleVI;
    private String titleEN;
    private String descriptionVI;
    private String descriptionEN;
    private String link;
    private FileMetaInfo file;
    private ActiveStatus status;

    public static BannerFileInfo from(BannerFileEntity entity) {
        if (entity == null) {
            return null;
        }
        BannerFileInfo dto = new BannerFileInfo();
        dto.setId(entity.getId());
        dto.setTitleVI(entity.getTitleVI());
        dto.setTitleEN(entity.getTitleEN());
        dto.setDescriptionVI(entity.getDescriptionVI());
        dto.setDescriptionEN(entity.getDescriptionEN());
        dto.setStatus(entity.getStatus());
        dto.setLink(entity.getLink());
        dto.setFile(FileMetaInfo.from(entity.getFile()));
        dto.setCreatedDate(entity.getCreateTime());
        dto.setLastModifiedDate(entity.getUpdateTime());
        return dto;
    }
}
