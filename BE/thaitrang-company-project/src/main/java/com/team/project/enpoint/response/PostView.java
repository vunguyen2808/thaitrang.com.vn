package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.PostEntity;
import com.team.project.database.model.ActiveStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class PostView extends AbstractAuditingDto {
    private UUID id;
    private String titleVI;
    private String titleEN;
    private String descriptionVI;
    private String descriptionEN;
    private String contentVI;
    private String contentEN;
    private ActiveStatus status;
    private boolean popular;
    private FileMetaInfo file;
    private PostCategoryInfo category;

    public static PostView from(PostEntity entity) {
        if (entity == null) {
            return null;
        }
        PostView dto = new PostView();
        dto.setId(entity.getId());
        dto.setTitleVI(entity.getTitleVI());
        dto.setTitleEN(entity.getTitleEN());
        dto.setDescriptionVI(entity.getDescriptionVI());
        dto.setDescriptionEN(entity.getDescriptionEN());
        dto.setContentVI(entity.getContentVI());
        dto.setContentEN(entity.getContentEN());
        dto.setStatus(entity.getStatus());
        dto.setPopular(entity.isPopular());
        dto.setFile(FileMetaInfo.from(entity.getFile()));
        dto.setCategory(PostCategoryInfo.from(entity.getCategory()));
        dto.setCreatedDate(entity.getCreateTime());
        dto.setLastModifiedDate(entity.getUpdateTime());
        return dto;
    }
}
