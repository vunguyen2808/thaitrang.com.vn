package com.team.project.security;

import com.team.project.lib.rest.ITokenProvider;
import com.team.project.lib.rest.TokenType;
import com.team.project.lib.rest.TokenValidateException;
import com.team.project.config.AppProperties;
import com.team.project.database.entity.AccountEntity;
import com.team.project.database.service.AccountEntityService;
import com.team.project.enpoint.response.AccessToken;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.util.StringUtils;

import javax.crypto.SecretKey;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.UUID;

@Slf4j
@Configuration
public class JwtTokenProvider implements ITokenProvider<BearerTokenRequest, AccessToken> {
    public static final String AUTH_TOKEN_TYPE = TokenType.BEARER.getValue();
    private final AppProperties appProperties;
    private final AccountEntityService accountEntityService;

    public JwtTokenProvider(AppProperties appProperties, AccountEntityService accountEntityService) {
        this.appProperties = appProperties;
        this.accountEntityService = accountEntityService;
    }

    public AccessToken createToken(AccountEntity accountEntity, boolean remember) {
        BearerTokenRequest request = BearerTokenRequest.builder()
                .id(accountEntity.getId().toString())
                .duration(getTokenValidity(remember))
                .login(accountEntity.getUserLogin())
                .role(accountEntity.getRole())
                .build();
        return createToken(request);
    }

    @Override
    public AccessToken createToken(BearerTokenRequest request) {
        SecretKey secretKey = Keys.hmacShaKeyFor(getSecretKey());
        String id = request.getId();
        String subject = request.getSubject();
        String issuer = request.getIssuer();
        Instant issuedAt = Instant.now();
        Instant expireAt = issuedAt.plus(request.getDuration());
        String token = Jwts.builder()
                .id(id)
                .subject(subject)
                .issuer(issuer)
                .issuedAt(Date.from(issuedAt))
                .expiration(Date.from(expireAt))
                .claims(request.getClaims())
                .signWith(secretKey)
                .compact();
        return AccessToken.builder()
                .id(id)
                .subject(subject)
                .issuer(issuer)
                .issuedAt(issuedAt)
                .expireAt(expireAt)
                .type(TokenType.BEARER)
                .token(token)
                .login(request.getLogin())
                .role(request.getRole())
                .build();
    }

    @Override
    public String resolveToken(HttpServletRequest request) {
        String token = request.getHeader(HttpHeaders.AUTHORIZATION);
        if (StringUtils.hasText(token) && token.startsWith(AUTH_TOKEN_TYPE)) {
            String jwtToken = token.substring(AUTH_TOKEN_TYPE.length() + 1);
            if (StringUtils.hasText(jwtToken) && !jwtToken.equals("null"))
                return jwtToken;
        }
        return null;
    }

    @Override
    public Claims validateToken(String token, byte[] secret) {
        try {
            if (StringUtils.hasText(token)) {
                SecretKey secretKey = Keys.hmacShaKeyFor(secret);
                return Jwts.parser()
                        .verifyWith(secretKey).build()
                        .parseSignedClaims(token)
                        .getPayload();
            }
        } catch (Exception e) {
            log.error("ValidateTokenException: {}", e.getMessage());
        }
        return null;
    }

    @Override
    public void resolveAndValidateToken(HttpServletRequest request) throws TokenValidateException {
        String resolvedToken = resolveToken(request);
        Claims claims = validateToken(resolvedToken, getSecretKey());
        if (claims != null) {
            UUID accountId = parseUUID(claims.getId());

            accountEntityService.findById(accountId).ifPresent(entity -> {
                SpringUser springUser = new SpringUser(entity);
                Authentication authentication = new UsernamePasswordAuthenticationToken(springUser, resolvedToken, springUser.getAuthorities());
                if (!springUser.isEnabled()) {
                    authentication.setAuthenticated(false);
                }
                SecurityContextHolder.getContext().setAuthentication(authentication);
            });
        }
    }

    private byte[] getSecretKey() {
        return appProperties.getJwtToken().getSecretKey().getBytes();
    }

    private Duration getTokenValidity(boolean remember) {
        AppProperties.JwtToken jwtToken = appProperties.getJwtToken();
        return remember ? jwtToken.getTokenValidityRemember() : jwtToken.getTokenValidity();
    }

    private UUID parseUUID(String id) {
        try {
            return UUID.fromString(id);
        } catch (Exception e) {
            return null;
        }
    }
}
