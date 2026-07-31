package com.jagadishjewellers.backend.storage.service;

import com.jagadishjewellers.backend.storage.dto.UploadResponse;
import com.jagadishjewellers.backend.storage.enums.BucketType;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface StorageService {

    UploadResponse upload(MultipartFile file, BucketType bucketType);

    List<UploadResponse> upload(List<MultipartFile> files,
                                BucketType bucketType);

    void delete(String imageUrl);

    void delete(List<String> imageUrls);

}