package com.team.project.enpoint.service;

import com.team.project.lib.rest.RestException;
import com.team.project.database.entity.AccountEntity;
import com.team.project.database.service.AccountEntityService;
import com.team.project.enpoint.request.AccountLoginForm;
import com.team.project.enpoint.response.AccessToken;
import com.team.project.security.JwtTokenProvider;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final AccountEntityService accountEntityService;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthService(AccountEntityService accountEntityService, PasswordEncoder passwordEncoder, JwtTokenProvider jwtTokenProvider) {
        this.accountEntityService = accountEntityService;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    public AccessToken loginAccount(AccountLoginForm form) {
        AccountEntity entity = accountEntityService.findByUserLogin(form.getLogin()).orElse(null);
        if (entity == null || !passwordEncoder.matches(form.getPassword(), entity.getPassword())) {
            throw RestException.badRequest("Exception.InvalidUsernameOrPassword");
        }
        return jwtTokenProvider.createToken(entity, form.isRemember());
    }
}
