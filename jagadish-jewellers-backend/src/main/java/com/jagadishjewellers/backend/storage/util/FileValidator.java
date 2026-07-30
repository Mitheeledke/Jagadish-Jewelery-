package com.jagadishjewellers.backend.storage.util;


import com.jagadishjewellers.backend.storage.exception.FileStorageException;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.util.Set;

@Component
public class FileValidator {

    private static final long MAX_SIZE = 5 * 1024 * 1024;

    private static final Set<String> ALLOWED_TYPES = Set.of(
            "image/jpeg",
            "image/png",
            "image/webp"
    );

    public void validate(MultipartFile file) {

        if (file == null || file.isEmpty()) {
            throw new FileStorageException("File is empty.");
        }

        if (file.getSize() > MAX_SIZE) {
            throw new FileStorageException("Maximum allowed size is 5 MB.");
        }

        if (!ALLOWED_TYPES.contains(file.getContentType())) {
            throw new FileStorageException(
                    "Only JPG, PNG and WEBP images are allowed."
            );
        }
    }
}