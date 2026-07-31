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

    /**
     * Example:
     * https://xxxxx.supabase.co
     */
    private String url;

    /**
     * Service Role Key
     */
    private String serviceRoleKey;

    /**
     * Storage Configuration
     */
    private Storage storage = new Storage();

    @Getter
    @Setter
    public static class Storage {

        /**
         * Bucket Name
         * Example:
         * jagadish-jewellers
         */
        private String bucket;

        /**
         * Example:
         * https://xxxxx.supabase.co/storage/v1/object/public/jagadish-jewellers
         */
        private String publicUrl;

    }

}