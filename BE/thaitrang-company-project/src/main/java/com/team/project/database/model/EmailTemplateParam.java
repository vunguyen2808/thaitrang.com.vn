package com.team.project.database.model;

import lombok.Getter;

import java.io.Serializable;
import java.util.LinkedHashMap;

@Getter
public class EmailTemplateParam extends LinkedHashMap<String, String> implements Serializable {
}
