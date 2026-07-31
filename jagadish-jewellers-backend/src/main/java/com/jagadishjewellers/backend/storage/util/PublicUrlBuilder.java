package com.jagadishjewellers.backend.storage.util;

import com.jagadishjewellers.backend.storage.config.SupabaseStorageProperties;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class PublicUrlBuilder {

    private final SupabaseStorageProperties properties;

    public String build(String objectPath) {

        return properties.getStorage()
                .getPublicUrl()
                + "/"
                + objectPath;
    }
}