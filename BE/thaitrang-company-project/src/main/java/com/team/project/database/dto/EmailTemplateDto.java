package com.team.project.database.dto;

import com.team.project.lib.convert.AbstractJsonSerializable;
import com.team.project.database.entity.EmailTemplateEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.EmailTemplateType;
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
public class EmailTemplateDto extends AbstractJsonSerializable {
    private UUID id;
    private String name;
    private EmailTemplateType type;
    private String subject;
    private String body;
    private ActiveStatus status;
    private Instant createTime;
    private Instant updateTime;

    public static EmailTemplateDto from(EmailTemplateEntity entity) {
        if (entity == null) {
            return null;
        }
        EmailTemplateDto dto = new EmailTemplateDto();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setType(entity.getType());
        dto.setSubject(entity.getSubject());
        dto.setBody(entity.getBody());
        dto.setStatus(entity.getStatus());
        dto.setCreateTime(entity.getCreateTime());
        dto.setUpdateTime(entity.getUpdateTime());
        return dto;
    }
}
