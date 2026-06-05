package com.team.project.security;

import com.team.project.lib.rest.ITokenRequest;
import com.team.project.database.model.AccountRole;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.Duration;
import java.util.Map;

@Getter
@Setter
@Builder
public class BearerTokenRequest implements ITokenRequest {
    private String id;
    private String subject;
    private String issuer;
    private Duration duration;
    private Map<String, ?> claims;

    private String login;
    private String name;
    private String email;
    private AccountRole role;
}
