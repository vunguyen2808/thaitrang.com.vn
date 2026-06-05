package com.team.project.enpoint.controller;

import com.team.project.lib.convert.Base64Util;
import com.team.project.lib.rest.RestException;
import com.team.project.lib.rest.RestResponse;
import com.team.project.enpoint.request.FileMetaCreateForm;
import com.team.project.enpoint.response.FileMetaData;
import com.team.project.enpoint.response.FileMetaInfo;
import com.team.project.enpoint.service.FileMetaService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.yaml.snakeyaml.util.UriEncoder;

import java.io.IOException;
import java.util.UUID;

@RestController
@Tag(name = "5. FileMetaController")
@RequestMapping("/file")
public class FileMetaController {
    private final FileMetaService fileMetaService;

    public FileMetaController(FileMetaService fileMetaService) {
        this.fileMetaService = fileMetaService;
    }

    @PostMapping(value = "/upload/json")
    public RestResponse<FileMetaInfo> uploadJsonFile(@Valid @RequestBody FileMetaCreateForm form) {
        FileMetaInfo fileMetaInfo = fileMetaService.create(form);
        return RestResponse.success(fileMetaInfo);
    }

    @PostMapping(value = "/upload/form", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public RestResponse<FileMetaInfo> uploadFormFile(@RequestParam("file") MultipartFile file) {
        try {
            byte[] contentBytes = file.getBytes();
            FileMetaInfo fileMetaInfo = fileMetaService.create(FileMetaCreateForm.builder()
                    .fileName(file.getOriginalFilename())
                    .contentType(file.getContentType())
                    .contentBase64(Base64Util.encodeBase64String(contentBytes))
                    .build());
            return RestResponse.success(fileMetaInfo);
        } catch (IOException e) {
            throw RestException.internalServerError("Unable to get bytes from file");
        }
    }

    @GetMapping(value = "/{id}/{accessKey}/info")
    public RestResponse<FileMetaInfo> getFileMetaInfo(@PathVariable UUID id, @PathVariable String accessKey) {
        FileMetaInfo fileMetaInfo = fileMetaService.getFileMetaInfo(id, accessKey);
        return RestResponse.success(fileMetaInfo);
    }

    @GetMapping(value = "/{id}/{accessKey}/view")
    public ResponseEntity<byte[]> viewFile(@PathVariable UUID id, @PathVariable String accessKey) {
        FileMetaData fileMetaData = fileMetaService.getFileMetaData(id, accessKey);
        return ResponseEntity.ok()
                .contentType(fileMetaService.parseMediaType(fileMetaData.getContentType()))
                .header(HttpHeaders.CONTENT_DISPOSITION, "filename=\"" + UriEncoder.encode(fileMetaData.getFileName()) + "\"")
                .body(fileMetaData.getContentBytes());
    }

    @GetMapping(value = "/{id}/{accessKey}/download")
    public ResponseEntity<byte[]> downloadFile(@PathVariable UUID id, @PathVariable String accessKey) {
        FileMetaData fileMetaData = fileMetaService.getFileMetaData(id, accessKey);
        return ResponseEntity.ok()
                .contentType(fileMetaService.parseMediaType(fileMetaData.getContentType()))
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + UriEncoder.encode(fileMetaData.getFileName()) + "\"")
                .body(fileMetaData.getContentBytes());
    }

    @GetMapping(value = "/{id}/{accessKey}/data")
    public RestResponse<FileMetaData> getFileMetaData(@PathVariable UUID id, @PathVariable String accessKey) {
        FileMetaData fileMetaData = fileMetaService.getFileMetaData(id, accessKey);
        return RestResponse.success(fileMetaData);
    }

    @DeleteMapping(value = "/{id}/{accessKey}")
    public RestResponse<FileMetaInfo> deleteFile(@PathVariable UUID id, @PathVariable String accessKey) {
        FileMetaInfo fileMetaInfo = fileMetaService.deleteFile(id, accessKey);
        return RestResponse.success(fileMetaInfo);
    }
}
