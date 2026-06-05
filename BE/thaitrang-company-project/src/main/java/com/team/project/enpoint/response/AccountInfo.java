package com.team.project.enpoint.response;

import com.team.project.database.dto.AbstractAuditingDto;
import com.team.project.database.entity.AccountEntity;
import com.team.project.database.model.AccountRole;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class AccountInfo extends AbstractAuditingDto {
    private UUID id;
    private String userLogin;
    private AccountRole role;

    public static AccountInfo from(AccountEntity entity) {
        if (entity == null) {
            return null;
        }
        AccountInfo info = new AccountInfo();
        info.setId(entity.getId());
        info.setUserLogin(entity.getUserLogin());
        info.setRole(entity.getRole());
        info.setCreatedDate(entity.getCreateTime());
        info.setLastModifiedDate(entity.getUpdateTime());
        return info;
    }
}
