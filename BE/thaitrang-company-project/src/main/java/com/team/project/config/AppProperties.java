package com.team.project.config;

import com.team.project.database.model.EmailProtocol;
import com.team.project.database.model.EmailSecure;
import com.team.project.lib.convert.JsonUtil;
import jakarta.annotation.PostConstruct;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

import java.net.URL;
import java.nio.file.Path;
import java.time.Duration;

@Slf4j
@Getter
@Setter
@Validated
@ConfigurationProperties(prefix = "app")
public class AppProperties {
    @NotNull
    private String name;

    @NotNull
    private String version;

    @NotNull
    private URL deployUrl;

    @NotNull
    private Path storage;

    @NotNull
    private StatusCode statusCode = StatusCode.OK;

    @NotNull
    private JwtToken jwtToken;

    private MailConfig mailConfig;

    @Getter
    @Setter
    public static class MailConfig {
        @NotNull
        private EmailProtocol protocol = EmailProtocol.SMTP;

        @NotBlank
        private String host;

        @NotNull
        private Integer port;

        @NotBlank
        private String sender;

        @NotBlank
        private String username;

        @NotBlank
        private String password;

        @NotNull
        private EmailSecure secure = EmailSecure.NONE;
    }

    @Getter
    @Setter
    public static class JwtToken {
        @NotNull
        private String secretKey;
        private Duration tokenValidity = Duration.ofHours(1);
        private Duration tokenValidityRemember = Duration.ofDays(1);
    }

    public enum StatusCode {
        OK, HTTP
    }

    @PostConstruct
    private void onPostConstruct() {
        log.info(JsonUtil.toJson(this));
    }
}
