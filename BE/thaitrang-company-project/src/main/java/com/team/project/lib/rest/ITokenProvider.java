package com.team.project.lib.rest;

import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletRequest;

public interface ITokenProvider<K extends ITokenRequest, V extends ITokenResponse> {
    V createToken(K request);

    String resolveToken(HttpServletRequest request);

    Claims validateToken(String token, byte[] secret);

    void resolveAndValidateToken(HttpServletRequest request) throws TokenValidateException;
}
