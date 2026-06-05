package com.team.project.enpoint.request;

import com.team.project.lib.convert.AbstractJsonSerializable;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class FileMetaCreateForm extends AbstractJsonSerializable {
    @NotBlank
    private String fileName;

    @NotBlank
    private String contentType;

    @NotNull
    private String contentBase64;
}
