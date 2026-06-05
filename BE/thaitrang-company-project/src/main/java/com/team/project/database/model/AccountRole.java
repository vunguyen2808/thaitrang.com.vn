package com.team.project.database.model;

import com.team.project.security.SecurityRole;
import lombok.Getter;

@Getter
public enum AccountRole {
    SYSTEM(SecurityRole.SYSTEM),
    ADMIN(SecurityRole.ADMIN),
    USER(SecurityRole.USER);

    private final SecurityRole securityRole;

    AccountRole(SecurityRole securityRole) {
        this.securityRole = securityRole;
    }
}
