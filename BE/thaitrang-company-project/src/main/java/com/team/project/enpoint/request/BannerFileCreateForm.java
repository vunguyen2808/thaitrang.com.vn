package com.team.project.enpoint.request;

import com.team.project.lib.convert.AbstractJsonSerializable;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BannerFileCreateForm extends AbstractJsonSerializable {
    @NotEmpty
    private String titleVI;

    @NotEmpty
    private String titleEN;

    private String descriptionVI;
    private String descriptionEN;
    private String link;

    @NotNull
    private FileMetaCreateForm file;
}
