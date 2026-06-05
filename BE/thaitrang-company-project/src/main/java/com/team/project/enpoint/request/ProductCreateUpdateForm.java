package com.team.project.enpoint.request;

import com.team.project.database.model.ActiveStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
public class ProductCreateUpdateForm {
    @NotEmpty
    private String nameVI;

    @NotEmpty
    private String nameEN;

    private String introduceVI;
    private String introduceEN;
    private String descriptionVI;
    private String descriptionEN;
    private String informationVI;
    private String informationEN;

    @Min(0)
    private long price;

    @Min(0)
    private long originalPrice;

    @Min(0)
    private long discount;

    private boolean trending;
    private boolean newArrival;

    @NotNull
    private ActiveStatus status;

    private UUID subCategoryId;

    private UUID collectionId;
}
