package com.team.project.lib.generate;

import com.team.project.lib.convert.Base64Util;
import lombok.Getter;

import java.nio.ByteBuffer;
import java.security.SecureRandom;
import java.util.Random;
import java.util.UUID;

public class RandomUtil {
    private static final SecureRandom random = new SecureRandom();

    public static String randomUUIDAsBase64Url() {
        return Base64Util.encodeBase64UrlString(randomUUIDAsBytes());
    }

    public static byte[] randomUUIDAsBytes() {
        return encodeUUIDAsBytes(UUID.randomUUID());
    }

    public static byte[] encodeUUIDAsBytes(UUID uuid) {
        long hi = uuid.getMostSignificantBits();
        long lo = uuid.getLeastSignificantBits();
        return ByteBuffer.allocate(16).putLong(hi).putLong(lo).array();
    }

    public static String randomBytesAsBase64Url(int length) {
        return Base64Util.encodeBase64UrlString(randomBytes(length));
    }

    public static byte[] randomBytes(int length) {
        byte[] bytes = new byte[Math.max(length, 0)];
        random.nextBytes(bytes);
        return bytes;
    }

    public static int randomInteger(int min, int max) {
        return random.nextInt(max + 1 - min) + min;
    }

    public static String randomString(int length, String stringChars) {
        if (stringChars == null || stringChars.isBlank()) stringChars = StringChar.AlphaNumeric.getValue();
        StringBuilder randomString = new StringBuilder(stringChars);

        Random random = new Random();
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < length; i++) {
            int index = random.nextInt(randomString.length());
            result.append(randomString.charAt(index));
        }
        return result.toString();
    }

    public static String randomString(int length, StringChar stringChar) {
        if (stringChar == null) stringChar = StringChar.AlphaNumeric;
        return randomString(length, stringChar.getValue());
    }

    public static String randomAlphaNumericString(int length) {
        return randomString(length, StringChar.AlphaNumeric);
    }

    public static String randomNumericString(int length) {
        return randomString(length, StringChar.Numeric);
    }

    @Getter
    public enum StringChar {
        AlphaUpper("ABCDEFGHIJKLMNOPQRSTUVWXYZ"),
        AlphaLower(AlphaUpper.getValue().toLowerCase()),
        Numeric("0123456789"),
        AlphaNumeric(AlphaUpper.getValue() + AlphaLower.getValue() + Numeric.getValue());

        private final String value;

        StringChar(String value) {
            this.value = value;
        }
    }
}
