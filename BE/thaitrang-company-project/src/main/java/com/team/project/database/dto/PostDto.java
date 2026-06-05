package com.team.project.database.dto;

import com.team.project.database.entity.PostCategoryEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.enpoint.response.PostCategoryInfo;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;
import java.util.UUID;

@Getter
@Setter
public class PostDto extends AbstractAuditingDto {
    private UUID id;
    private String titleVI;
    private String titleEN;
    private ActiveStatus status;
    private boolean popular;
    private PostCategoryInfo category;

    public PostDto(UUID id, String titleVI, String titleEN, ActiveStatus status, boolean popular, PostCategoryEntity category, Instant createDate, Instant lastModifiedDate) {
        this.id = id;
        this.titleVI = titleVI;
        this.titleEN = titleEN;
        this.status = status;
        this.popular = popular;
        this.category = PostCategoryInfo.from(category);
        this.createdDate = createDate;
        this.lastModifiedDate = lastModifiedDate;
    }
}
