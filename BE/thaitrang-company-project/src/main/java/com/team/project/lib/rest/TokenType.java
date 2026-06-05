package com.team.project.lib.rest;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import lombok.Getter;

@Getter
public enum TokenType {
    BASIC("Basic"),
    BEARER("Bearer");

    @JsonValue
    private final String value;

    TokenType(String value) {
        this.value = value;
    }

    @JsonCreator
    public static TokenType fromString(String value) {
        for (TokenType type : TokenType.values()) {
            if (type.name().equals(value) || type.getValue().equals(value))
                return type;
        }
        return null;
    }
}
