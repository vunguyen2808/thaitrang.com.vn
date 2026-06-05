package com.team.project.database.model;

import com.fasterxml.jackson.annotation.JsonCreator;
import lombok.Getter;

@Getter
public enum EmailProtocol {
    POP("pop"), IMAP("imap"), SMTP("smtp");

    private final String value;

    EmailProtocol(String value) {
        this.value = value;
    }

    @JsonCreator
    public static EmailProtocol fromString(String string) {
        for (EmailProtocol emailProtocol : EmailProtocol.values()) {
            if (emailProtocol.toString().equalsIgnoreCase(string) || emailProtocol.getValue().equalsIgnoreCase(string)) {
                return emailProtocol;
            }
        }
        return null;
    }

    @JsonCreator
    public static EmailProtocol fromInt(int integer) {
        for (EmailProtocol emailProtocol : EmailProtocol.values()) {
            if (integer == emailProtocol.ordinal()) {
                return emailProtocol;
            }
        }
        return null;
    }
}
