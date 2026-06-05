package com.team.project.enpoint.request;

import com.team.project.lib.convert.AbstractJsonSerializable;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AccountLoginForm extends AbstractJsonSerializable {
    @NotBlank
    private String login;

    @NotBlank
    private String password;

    private boolean remember;
}
