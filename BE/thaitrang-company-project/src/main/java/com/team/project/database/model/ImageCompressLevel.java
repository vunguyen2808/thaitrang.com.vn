package com.team.project.database.model;

import lombok.Getter;

@Getter
public enum ImageCompressLevel {
    SOFT(1080, 0.9),
    MEDIUM(720, 0.9),
    HARD(320, 0.9);

    private final int targetWidth;
    private final double quality;

    ImageCompressLevel(int targetWidth, double quality) {
        this.targetWidth = targetWidth;
        this.quality = quality;
    }
}
