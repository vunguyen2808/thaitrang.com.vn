package com.team.project.enpoint.request;

import com.team.project.database.model.ActiveStatus;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class PostUpdateForm {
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
    private UUID postCategoryId;

    @NotNull
    private ActiveStatus status;
}
