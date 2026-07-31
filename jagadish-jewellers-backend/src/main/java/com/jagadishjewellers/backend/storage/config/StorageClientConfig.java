package com.jagadishjewellers.backend.storage.config;

import org.springframework.boot.restclient.autoconfigure.RestClientBuilderConfigurer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
public class StorageClientConfig {

    @Bean
    public RestClient storageRestClient(
            RestClientBuilderConfigurer configurer,
            SupabaseStorageProperties properties
    ) {

        RestClient.Builder builder = RestClient.builder()
                .baseUrl(properties.getUrl())
                .defaultHeader(
                        "Authorization",
                        "Bearer " + properties.getServiceRoleKey()
                )
                .defaultHeader(
                        "apikey",
                        properties.getServiceRoleKey()
                );

        return configurer.configure(builder).build();
    }
}