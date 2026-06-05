package com.team.project.database.model;

import org.springframework.context.MessageSource;

import java.util.Locale;

public interface EnumDescription {
    int ordinal();

    String name();

    default String getDescription() {
        String packageName = this.getClass().getPackageName();
        String canonicalName = this.getClass().getCanonicalName();
        return canonicalName.replace(packageName, "EnumDescription") + "." + this.getLabel();
    }

    default String getDescription(MessageSource messageSource, Locale locale) {
        String message = this.getDescription();
        if (messageSource != null && locale != null) {
            message = messageSource.getMessage(message, null, message, locale);
        }
        return message;
    }

    default int getIndex() {
        return this.ordinal();
    }

    default String getLabel() {
        return this.name();
    }
}
