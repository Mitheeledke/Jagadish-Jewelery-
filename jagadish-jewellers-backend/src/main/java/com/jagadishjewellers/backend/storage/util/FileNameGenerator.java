package com.jagadishjewellers.backend.storage.util;

import com.jagadishjewellers.backend.storage.enums.BucketType;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.UUID;

@Component
public class FileNameGenerator {

    public String generate(String originalFilename,
                           BucketType bucketType) {

        String extension = "";

        int index = originalFilename.lastIndexOf(".");

        if (index != -1) {
            extension = originalFilename.substring(index);
        }

        return bucketType.name().toLowerCase()
                + "_"
                + LocalDate.now().toString().replace("-", "")
                + "_"
                + UUID.randomUUID().toString().substring(0, 8)
                + extension;
    }
}