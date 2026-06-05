package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.FileMetaEntity;
import com.team.project.database.entity.PostCategoryEntity;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;
import java.util.UUID;

@Getter
@Setter
public class PostInfo extends AbstractAuditingDto {
    private UUID id;
    private String titleVI;
    private String titleEN;
    private String descriptionVI;
    private String descriptionEN;
    private boolean popular;
    private FileMetaInfo file;
    private PostCategoryInfo category;

    public PostInfo(UUID id, String titleVI, String titleEN, String descriptionVI, String descriptionEN, boolean popular, FileMetaEntity file, PostCategoryEntity category, Instant createdDate, Instant lastModifiedDate) {
        this.id = id;
        this.titleVI = titleVI;
        this.titleEN = titleEN;
        this.descriptionVI = descriptionVI;
        this.descriptionEN = descriptionEN;
        this.popular = popular;
        this.file = FileMetaInfo.from(file);
        this.category = PostCategoryInfo.from(category);
        this.createdDate = createdDate;
        this.lastModifiedDate = lastModifiedDate;
    }
}
