package com.jagadishjewellers.backend.dto.response;

import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryResponse {

    private UUID id;

    private String name;

    private String slug;

    private String description;

    private String imageUrl;

    private Integer displayOrder;

    private Boolean active;

    private Integer productCount;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}