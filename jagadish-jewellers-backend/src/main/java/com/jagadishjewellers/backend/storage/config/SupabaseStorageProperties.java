package com.jagadishjewellers.backend.storage.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Getter
@Setter
@Component
@ConfigurationProperties(prefix = "supabase")
public class SupabaseStorageProperties {

    private String url;

    private String serviceRoleKey;

    private Bucket bucket = new Bucket();

    @Getter
    @Setter
    public static class Bucket {

        private String categories;

        private String products;

        private String shop;

        private String banners;

    }

}