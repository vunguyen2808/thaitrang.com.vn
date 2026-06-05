package com.team.project.security;

import lombok.Getter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

@Getter
public enum SecurityRole {
    SYSTEM(2, "ROLE_SYSTEM"),
    ADMIN(1, "ROLE_ADMIN"),
    USER(0, "ROLE_USER");

    private final int level;
    private final String authority;

    SecurityRole(int level, String authority) {
        this.level = level;
        this.authority = authority;
    }

    public GrantedAuthority getGrantedAuthority() {
        return new SimpleGrantedAuthority(authority);
    }

    public static SecurityRole fromString(String name) {
        for (SecurityRole role : SecurityRole.values()) {
            if (role.name().equalsIgnoreCase(name)) {
                return role;
            }
        }
        return null;
    }
}
