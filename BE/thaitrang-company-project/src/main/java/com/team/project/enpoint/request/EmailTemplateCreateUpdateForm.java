package com.team.project.enpoint.request;

import com.team.project.lib.convert.AbstractJsonSerializable;
import com.team.project.database.model.ActiveStatus;
import com.team.project.database.model.EmailTemplateType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class EmailTemplateCreateUpdateForm extends AbstractJsonSerializable {
    @NotBlank
    private String name;

    @NotNull
    private EmailTemplateType type;

    @NotBlank
    private String subject;

    @NotBlank
    private String body;

    @NotNull
    private ActiveStatus status;
}
