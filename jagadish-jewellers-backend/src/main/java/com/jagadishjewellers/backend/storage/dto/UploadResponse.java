package com.jagadishjewellers.backend.storage.dto;

import lombok.Builder;
import lombok.Data;
import lombok.Setter;

@Data
@Builder
public class UploadResponse {

    private String fileName;

    private String url;
}