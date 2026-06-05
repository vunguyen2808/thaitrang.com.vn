package com.team.project.enpoint.request;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class PostCreateForm {
    @NotEmpty
    private String titleVI;

    @NotEmpty
    private String titleEN;

    private String descriptionVI;
    private String descriptionEN;

    @NotEmpty
    private String contentVI;

    @NotEmpty
    private String contentEN;

    private boolean popular;

    @NotNull
    private FileMetaCreateForm file;

    @NotNull
    private UUID postCategoryId;
}
