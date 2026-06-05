package com.team.project.enpoint.response;

import com.team.project.lib.convert.AbstractJsonSerializable;
import com.team.project.lib.rest.ITokenResponse;
import com.team.project.lib.rest.TokenType;
import com.team.project.database.model.AccountRole;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;

@Getter
@Setter
@Builder
public class AccessToken extends AbstractJsonSerializable implements ITokenResponse {
    private String id;
    private String subject;
    private String issuer;
    private Instant issuedAt;
    private Instant expireAt;
    private TokenType type;
    private String token;
    private String login;
    private AccountRole role;
    private Instant expiresAt;
}
