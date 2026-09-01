package com.jagadishjewellers.backend.storage.client.impl;

import com.jagadishjewellers.backend.storage.client.StorageClient;
import com.jagadishjewellers.backend.storage.config.SupabaseStorageProperties;
import com.jagadishjewellers.backend.storage.exception.FileStorageException;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class SupabaseStorageClient implements StorageClient {

    private final RestClient storageRestClient;
    private final SupabaseStorageProperties properties;

    @Override
    public void upload(MultipartFile file, String objectPath) {
        try {
            // 1. Determine the content type safely
            String detectedType = file.getContentType();
            String finalContentType = (detectedType != null)
             ? detectedType :
              MediaType.APPLICATION_OCTET_STREAM_VALUE;

            // 2. Send raw binary bytes directly to Supabase
            storageRestClient.post()
                .uri("/storage/v1/object/{bucket}/{path}",
                    properties.getStorage().getBucket(),
                    objectPath)
                .headers(h -> h.set("Content-Type", finalContentType)) // Fixed: finalContentType is effectively final
                .body(file.getBytes()) 
                .retrieve()
                .onStatus(HttpStatusCode::isError, (request, response) -> {
                    throw new FileStorageException(
                        "Failed to upload file to Supabase Storage. HTTP Status: "
                            + response.getStatusCode());
                })
                .toBodilessEntity();

        } catch (IOException ex) {
            throw new FileStorageException(
                    "Unable to read uploaded file.",
                    ex
            );
        }
    }

    @Override
    public void delete(String objectPath) {
        if (objectPath == null || objectPath.isBlank()) {
            return;
        }

        String cleanPath = objectPath.startsWith("/")
                ? objectPath.substring(1)
                : objectPath;

        Map<String, List<String>> request = Map.of(
                "prefixes",
                List.of(cleanPath)
        );

        storageRestClient.method(HttpMethod.DELETE)
                .uri("/storage/v1/object/{bucket}",
                        properties.getStorage().getBucket())
                .headers(h -> h.setContentType(MediaType.APPLICATION_JSON))
                .body(request)
                .retrieve()
                .onStatus(HttpStatusCode::isError, (req, res) -> {
                    throw new FileStorageException(
                            "Failed to delete image from Supabase Storage. HTTP Status: "
                                    + res.getStatusCode());
                })
                .toBodilessEntity();
    }
}
