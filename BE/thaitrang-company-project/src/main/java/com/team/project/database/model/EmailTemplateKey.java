package com.team.project.database.model;

import lombok.Getter;

@Getter
public enum EmailTemplateKey implements EnumDescription {
    APP_URL("{{app_url}}"),
    APP_NAME("{{app_name}}"),
    APP_VERSION("{{app_version}}"),
    APP_CONTACT("{{app_contact}}"),
    ACCOUNT_EMAIL("{{account_email}}"),
    ACCOUNT_LOGIN("{{account_login}}"),
    ACCOUNT_NAME("{{account_name}}"),
    ACCOUNT_ROLE("{{account_role}}"),
    VERIFY_CODE("{{verify_code}}"),
    RECIPIENT_ID("{{recipient_id}}"),
    RECIPIENT_NAME("{{recipient_name}}"),
    RECIPIENT_EMAIL("{{recipient_email}}"),
    PURCHASE_ID("{{purchaseId}}"),
    CUSTOMER_NAME("{{customerName}}"),
    CUSTOMER_EMAIL("{{customerEmail}}"),
    CUSTOMER_PHONE("{{customerPhone}}"),
    CUSTOMER_ADDRESS("{{customerAddress}}"),
    NOTE("{{note}}"),
    ACCESS_CODE("{{access_code}}"),
    ACCESS_LINK("{{access_link}}"),
    ;

    private final String replacement;

    EmailTemplateKey(String replacement) {
        this.replacement = replacement;
    }
}
