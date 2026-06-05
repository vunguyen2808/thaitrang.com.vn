package com.team.project.enpoint.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.io.Serializable;
import java.util.List;

@Getter
@Setter
public class PurchaseCreateUpdateForm implements Serializable {
    @NotNull
    private String customerName;

    private String customerEmail;

    @NotNull
    private String customerPhone;

    private String customerAddress;
    private String note;

    @NotNull
    private List<PurchaseTransactionCreateForm> products;
}
