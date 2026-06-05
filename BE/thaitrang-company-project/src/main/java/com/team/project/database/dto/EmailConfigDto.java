package com.team.project.database.dto;

import com.team.project.lib.convert.AbstractJsonSerializable;
import com.team.project.database.entity.EmailConfigEntity;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.EmailProtocol;
import com.team.project.database.model.EmailSecure;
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
public class EmailConfigDto extends AbstractJsonSerializable {
    private UUID id;
    private String name;
    private String email;
    private String password;
    private EmailProtocol protocol;
    private String host;
    private Integer port;
    private EmailSecure secure;
    private ActiveStatus status;
    private Instant createTime;
    private Instant updateTime;

    public static EmailConfigDto from(EmailConfigEntity entity) {
        if (entity == null) {
            return null;
        }
        EmailConfigDto dto = new EmailConfigDto();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setEmail(entity.getEmail());
        dto.setPassword("********");
        dto.setProtocol(entity.getProtocol());
        dto.setHost(entity.getHost());
        dto.setPort(entity.getPort());
        dto.setSecure(entity.getSecure());
        dto.setStatus(entity.getStatus());
        dto.setCreateTime(entity.getCreateTime());
        dto.setUpdateTime(entity.getUpdateTime());
        return dto;
    }
}
