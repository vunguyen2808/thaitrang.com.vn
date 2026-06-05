package com.team.project.security;

import com.team.project.config.RestExceptionHandler;
import com.team.project.lib.rest.RestException;
import com.team.project.lib.rest.TokenValidateException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.constraints.NotNull;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.filter.RequestContextFilter;

import java.io.IOException;

@Slf4j
@Configuration
public class JwtTokenFilter extends RequestContextFilter {
    private final JwtTokenProvider jwtTokenProvider;
    private final RestExceptionHandler restExceptionHandler;

    public JwtTokenFilter(JwtTokenProvider jwtTokenProvider, RestExceptionHandler restExceptionHandler) {
        this.jwtTokenProvider = jwtTokenProvider;
        this.restExceptionHandler = restExceptionHandler;
    }

    @Override
    protected void doFilterInternal(@NotNull HttpServletRequest request, @NotNull HttpServletResponse response, @NotNull FilterChain filterChain) throws ServletException, IOException {
        try {
            jwtTokenProvider.resolveAndValidateToken(request);
        } catch (RestException e) {
            restExceptionHandler.lazyHandleRestException(e);
        } catch (TokenValidateException e) {
            log.error("TokenValidateException: {}", e.getMessage());
            restExceptionHandler.lazyHandleRestException(RestException.unauthorized(e.getMessage()));
        }
        filterChain.doFilter(request, response);
    }
}
