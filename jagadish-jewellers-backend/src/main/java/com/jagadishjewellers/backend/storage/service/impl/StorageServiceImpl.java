package com.jagadishjewellers.backend.storage.service.impl;

import com.jagadishjewellers.backend.storage.client.StorageClient;
import com.jagadishjewellers.backend.storage.dto.UploadResponse;
import com.jagadishjewellers.backend.storage.enums.BucketType;
import com.jagadishjewellers.backend.storage.service.StorageService;
import com.jagadishjewellers.backend.storage.util.FileNameGenerator;
import com.jagadishjewellers.backend.storage.util.FileValidator;
import com.jagadishjewellers.backend.storage.util.PublicUrlBuilder;
import com.jagadishjewellers.backend.storage.util.UrlParser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StorageServiceImpl implements StorageService {

    private final StorageClient storageClient;

    private final FileValidator fileValidator;

    private final FileNameGenerator fileNameGenerator;

    private final PublicUrlBuilder publicUrlBuilder;

    private final UrlParser urlParser;

    @Override
    public UploadResponse upload(MultipartFile file,
                                 BucketType bucketType) {

        fileValidator.validate(file);

        String objectPath = fileNameGenerator.generate(
        file.getOriginalFilename(),
        bucketType
);

        storageClient.upload(file, objectPath);

        String url = publicUrlBuilder.build(objectPath);

        return UploadResponse.builder()
                .fileName(file.getOriginalFilename())
                .url(url)
                .build();
    }

    @Override
    public List<UploadResponse> upload(List<MultipartFile> files,
                                       BucketType bucketType) {

        if (files == null || files.isEmpty()) {
            return List.of();
        }

        return files.stream()
                .map(file -> upload(file, bucketType))
                .toList();
    }

    @Override
    public void delete(String imageUrl) {

        if (imageUrl == null || imageUrl.isBlank()) {
            return;
        }

        String objectPath =
                urlParser.extractObjectPath(imageUrl);

        storageClient.delete(objectPath);
    }

    @Override
    public void delete(List<String> imageUrls) {

        if (imageUrls == null || imageUrls.isEmpty()) {
            return;
        }

        imageUrls.stream()
                .filter(url -> url != null && !url.isBlank())
                .forEach(this::delete);
    }

}