package com.team.project.enpoint.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.io.Serializable;
import java.util.UUID;

@Getter
@Setter
public class PurchaseTransactionCreateForm implements Serializable {
    @Min(0)
    private int quantity;

    @NotNull
    private UUID productId;
}
