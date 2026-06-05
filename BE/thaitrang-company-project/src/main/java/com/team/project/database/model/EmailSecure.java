package com.team.project.database.model;

import com.fasterxml.jackson.annotation.JsonCreator;
import lombok.Getter;

@Getter
public enum EmailSecure {
    NONE, SSL, TLS;

    @JsonCreator
    public static EmailSecure fromString(String string) {
        for (EmailSecure emailSecure : EmailSecure.values()) {
            if (emailSecure.toString().equalsIgnoreCase(string)) {
                return emailSecure;
            }
        }
        return NONE;
    }

    @JsonCreator
    public static EmailSecure fromInt(int integer) {
        for (EmailSecure emailSecure : EmailSecure.values()) {
            if (integer == emailSecure.ordinal()) {
                return emailSecure;
            }
        }
        return NONE;
    }
}
