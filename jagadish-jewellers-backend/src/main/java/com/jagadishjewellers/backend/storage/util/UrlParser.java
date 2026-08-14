package com.jagadishjewellers.backend.storage.util;

import com.jagadishjewellers.backend.storage.config.SupabaseStorageProperties;
import com.jagadishjewellers.backend.storage.exception.FileStorageException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class UrlParser {

    private final SupabaseStorageProperties properties;

    public String extractObjectPath(String imageUrl) {

        if (imageUrl == null || imageUrl.isBlank()) {
            throw new FileStorageException("Image URL cannot be empty.");
        }

        String publicUrl = properties.getStorage().getPublicUrl();

        if (!imageUrl.startsWith(publicUrl)) {
            throw new FileStorageException("Invalid Supabase image URL: " + imageUrl);
        }

        // Extract relative path
        String objectPath = imageUrl.substring(publicUrl.length());

        // Clean up any leading slash (e.g. "/categories/abc.png" -> "categories/abc.png")
        if (objectPath.startsWith("/")) {
            objectPath = objectPath.substring(1);
        }

        return objectPath;
    }
}