package com.team.project.enpoint.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductCategoryCreateUpdateForm {
    @NotNull
    private String nameVI;

    @NotNull
    private String nameEN;
}
