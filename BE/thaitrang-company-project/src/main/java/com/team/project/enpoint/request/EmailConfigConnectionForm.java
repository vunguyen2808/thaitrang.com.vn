package com.team.project.enpoint.request;

import com.team.project.lib.convert.AbstractJsonSerializable;
import com.team.project.database.model.EmailProtocol;
import com.team.project.database.model.EmailSecure;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class EmailConfigConnectionForm extends AbstractJsonSerializable {
    @NotNull
    private EmailProtocol protocol;

    @NotNull
    private String host;

    @NotNull
    private Integer port;

    @NotNull
    private EmailSecure secure;

    @Email
    @NotNull
    private String email;

    @NotNull
    private String password;
}
