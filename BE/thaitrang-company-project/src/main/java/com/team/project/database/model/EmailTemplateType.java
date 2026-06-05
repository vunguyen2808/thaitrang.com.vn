package com.team.project.database.model;

import lombok.Getter;

import java.util.List;

@Getter
public enum EmailTemplateType {
    PURCHASE_ORDER(
            EmailTemplateKey.ACCOUNT_LOGIN,
            EmailTemplateKey.ACCOUNT_EMAIL,
            EmailTemplateKey.ACCOUNT_NAME,
            EmailTemplateKey.ACCESS_LINK
            );

    private final List<EmailTemplateKey> keys;

    EmailTemplateType(EmailTemplateKey... keys) {
        this.keys = List.of(keys);
    }
}
