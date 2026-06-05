package com.team.project.database.util;

import jakarta.activation.DataHandler;
import jakarta.activation.DataSource;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeBodyPart;
import jakarta.mail.internet.MimeMultipart;
import jakarta.mail.util.ByteArrayDataSource;
import lombok.Getter;
import lombok.Setter;
import lombok.extern.slf4j.Slf4j;
import org.yaml.snakeyaml.util.UriEncoder;

import java.util.ArrayList;
import java.util.List;

@Slf4j
@Setter
@Getter
public class EmailMessage {
    private List<InternetAddress> to = new ArrayList<>();
    private List<InternetAddress> cc = new ArrayList<>();
    private List<InternetAddress> bcc = new ArrayList<>();
    private String subject;
    private String body;
    private List<FileAttachment> attachments = new ArrayList<>();
    private ContentType contentType = ContentType.Html;
    private TransferEncoding transferEncoding = TransferEncoding.quoted;

    public MimeMultipart toMimeMultipart() throws MessagingException {
        MimeMultipart multipart = new MimeMultipart();
        multipart.addBodyPart(makeTextBodyPart());
        for (FileAttachment attachment : attachments) {
            multipart.addBodyPart(makeFileBodyPart(attachment));
        }
        return multipart;
    }

    public void addFile(String fileName, String contentType, byte[] fileContent) {
        attachments.add(new FileAttachment(fileName, contentType, fileContent));
    }

    public MimeBodyPart makeTextBodyPart() throws MessagingException {
        MimeBodyPart bodyPart = new MimeBodyPart();
        bodyPart.setText(body, "UTF-8");
        bodyPart.setHeader("Content-Transfer-Encoding", transferEncoding.value);
        bodyPart.setHeader("Content-type", contentType.value + "; charset=utf-8");
        return bodyPart;
    }

    public MimeBodyPart makeFileBodyPart(FileAttachment fileAttachment) {
        try {
            DataSource ds = new ByteArrayDataSource(fileAttachment.getFileContent(), fileAttachment.getContentType());
            MimeBodyPart filePart = new MimeBodyPart();
            String header = "attachment; filename=\"" + UriEncoder.encode(fileAttachment.getOriginalFileName()) + "\"";
            filePart.setHeader("Content-Disposition", header);
            filePart.setDataHandler(new DataHandler(ds));
            return filePart;
        } catch (MessagingException e) {
            log.error(e.getMessage(), e);
            return null;
        }
    }

    @Getter
    public enum ContentType {
        Text("text/plain"), Html("text/html");
        private final String value;

        ContentType(String s) {
            value = s;
        }
    }

    @Getter
    public enum TransferEncoding {
        bit7("7bit"), bit8("8bit"), base64("base64"), quoted("quoted-printable");
        private final String value;

        TransferEncoding(String s) {
            value = s;
        }
    }

    @Getter
    public static class FileAttachment {
        private final String originalFileName;
        private final String contentType;
        private final byte[] fileContent;

        public FileAttachment(String originalFileName, String contentType, byte[] fileContent) {
            this.originalFileName = originalFileName;
            this.contentType = contentType;
            this.fileContent = fileContent;
        }
    }
}
