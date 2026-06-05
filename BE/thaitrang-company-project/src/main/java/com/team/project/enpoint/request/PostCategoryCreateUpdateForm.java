package com.team.project.enpoint.request;

import com.team.project.database.model.ActiveStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PostCategoryCreateUpdateForm {
    @NotNull
    private String nameVI;

    @NotNull
    private String nameEN;

    @NotNull
    private ActiveStatus status;
}
