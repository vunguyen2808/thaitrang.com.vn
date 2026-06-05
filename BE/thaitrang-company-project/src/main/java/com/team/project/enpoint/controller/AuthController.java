package com.team.project.enpoint.controller;

import com.team.project.lib.rest.RestResponse;
import com.team.project.enpoint.request.AccountLoginForm;
import com.team.project.enpoint.response.AccessToken;
import com.team.project.enpoint.service.AuthService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@Tag(name = "1. AuthController")
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public RestResponse<AccessToken> login(@Valid @RequestBody AccountLoginForm form) {
        AccessToken accessToken = authService.loginAccount(form);
        return RestResponse.success(accessToken);
    }
}
