package com.team.project.database.util;

import com.team.project.lib.rest.RestException;
import net.coobird.thumbnailator.Thumbnails;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;

public class ImageCompressor {

    private static final long MAX_INPUT_BYTES = 10 * 1024 * 1024; // 10MB

    public static byte[] compress(String base64, int targetWidth, double quality) {
        return compress(Base64.getDecoder().decode(base64), targetWidth, quality);
    }

    /**
     * @param targetWidth chiều rộng mong muốn
     * @param quality     chất lượng ảnh:
     *                    1.0 = gần như gốc
     *                    0.8 = đẹp + nhẹ
     *                    0.6 = khá nhẹ
     *                    0.4 = nén mạnh
     */
    public static byte[] compress(byte[] originalBytes, int targetWidth, double quality) {
        validateInput(originalBytes);

        if (targetWidth <= 0) {
            throw RestException.badRequest("Exception.InvalidTargetWidth");
        }

        if (quality <= 0 || quality > 1) {
            throw RestException.badRequest("Exception.InvalidImageQuality");
        }

        try {

            BufferedImage originalImage = ImageIO.read(new ByteArrayInputStream(originalBytes));

            if (originalImage == null) {
                throw RestException.badRequest("Exception.UnableToReadOriginalImage");
            }

            targetWidth = Math.min(targetWidth, originalImage.getWidth());

            ByteArrayOutputStream output = new ByteArrayOutputStream();

            Thumbnails.of(originalImage)
                    .width(targetWidth)
                    .outputFormat("jpg")
                    .outputQuality(quality)
                    .toOutputStream(output);

            return output.toByteArray();

        } catch (IOException e) {
            throw RestException.badRequest("Exception.CannotCompressImage");
        }
    }

    private static void validateInput(byte[] bytes) {

        if (bytes == null || bytes.length == 0) {
            throw RestException.badRequest("Exception.EmptyImage");
        }

        if (bytes.length > MAX_INPUT_BYTES) {
            throw RestException.badRequest("Exception.ImageTooLarge");
        }
    }
}