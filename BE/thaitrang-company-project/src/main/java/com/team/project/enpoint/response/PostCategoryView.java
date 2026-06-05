package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.PostCategoryEntity;
import com.team.project.database.model.ActiveStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
public class PostCategoryView extends AbstractAuditingDto {
    private UUID id;
    private String nameVI;
    private String nameEN;
    private ActiveStatus status;
    private List<PostInfo> posts;

    public static PostCategoryView from(PostCategoryEntity entity) {
        if (entity == null) {
            return null;
        }
        PostCategoryView dto = new PostCategoryView();
        dto.setId(entity.getId());
        dto.setNameVI(entity.getNameVI());
        dto.setNameEN(entity.getNameEN());
        dto.setStatus(entity.getStatus());
        dto.setPosts(entity.getPosts().stream()
                .map((p) -> new PostInfo(p.getId(), p.getTitleVI(), p.getTitleEN(), p.getDescriptionVI(),
                        p.getDescriptionEN(), p.isPopular(), p.getFile(), p.getCategory(), p.getCreateTime(),
                        p.getUpdateTime()))
                .toList());
        dto.setCreatedDate(entity.getCreateTime());
        dto.setLastModifiedDate(entity.getUpdateTime());
        return dto;
    }
}
