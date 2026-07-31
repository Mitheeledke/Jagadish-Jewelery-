package com.jagadishjewellers.backend.storage.util;

import com.jagadishjewellers.backend.storage.enums.BucketType;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.UUID;

@Component
public class FileNameGenerator {

    public String generate(String originalFilename,
                           BucketType bucketType) {

        String extension = getExtension(originalFilename);

        LocalDate today = LocalDate.now();

        return String.format(
                "%s/%d/%02d/%s%s",
                bucketType.getDirectory(),
                today.getYear(),
                today.getMonthValue(),
                UUID.randomUUID(),
                extension
        );
    }

    private String getExtension(String filename) {

        if (filename == null || !filename.contains(".")) {
            return "";
        }

        return filename.substring(filename.lastIndexOf("."));
    }
}