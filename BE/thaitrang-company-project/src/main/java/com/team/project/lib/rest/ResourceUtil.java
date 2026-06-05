package com.team.project.lib.rest;

import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ClassPathResource;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Optional;

@Slf4j
public class ResourceUtil {
    public static Optional<byte[]> getSystemResource(String path) {
        try {
            return Optional.ofNullable(getSystemResourceAsBytes(path));
        } catch (Exception e) {
            return Optional.empty();
        }
    }

    public static byte[] getSystemResourceAsBytes(String path) throws Exception {
        InputStream resourceStream = ClassLoader.getSystemResourceAsStream(path);
        assert resourceStream != null;
        return resourceStream.readAllBytes();
    }

    public static Optional<byte[]> getClassPathResource(String path) {
        try {
            return Optional.ofNullable(getClassPathResourceAsBytes(path));
        } catch (Exception e) {
            return Optional.empty();
        }
    }

    public static byte[] getClassPathResourceAsBytes(String path) throws IOException {
        ClassPathResource resource = new ClassPathResource(path);
        return resource.getInputStream().readAllBytes();
    }

    public static void writeFile(Path path, byte[] content) throws IOException {
        if (Files.notExists(path))
            Files.createDirectories(path.getParent());
        Files.copy(new ByteArrayInputStream(content), path, StandardCopyOption.REPLACE_EXISTING);
    }

    /*public static boolean writeFile(Path path, byte[] content) {
        try {
            if (Files.notExists(path))
                Files.createDirectories(path.getParent());
            Files.copy(new ByteArrayInputStream(content), path, StandardCopyOption.REPLACE_EXISTING);
            log.info("saveFileSuccess: {}", path);
            return true;
        } catch (Exception e) {
            log.error("saveFileException: {}", e.getMessage());
            return false;
        }
    }*/

    public static Optional<byte[]> readFile(Path path) {
        try {
            if (Files.notExists(path))
                return Optional.empty();
            return Optional.of(Files.readAllBytes(path));
        } catch (Exception e) {
            log.error("readFileException: {}", e.getMessage());
            return Optional.empty();
        }
    }
}
