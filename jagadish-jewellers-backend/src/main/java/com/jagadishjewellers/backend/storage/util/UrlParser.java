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

        String prefix = properties.getStorage().getPublicUrl() + "/";

        if (!imageUrl.startsWith(prefix)) {
            throw new FileStorageException(
                    "Invalid Supabase image URL."
            );
        }

        return imageUrl.substring(prefix.length());
    }
}