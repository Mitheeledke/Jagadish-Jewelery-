package com.jagadishjewellers.backend.storage.client;

import org.springframework.web.multipart.MultipartFile;

public interface StorageClient {

    void upload(MultipartFile file, String objectPath);

    void delete(String objectPath);

}