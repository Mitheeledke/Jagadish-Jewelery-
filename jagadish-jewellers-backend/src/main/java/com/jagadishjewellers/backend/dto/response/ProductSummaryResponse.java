package com.jagadishjewellers.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProductSummaryResponse {

    private UUID id;

    private String code;

    private String title;

    private String categoryName;

    private String primaryImageUrl;

    private Boolean featured;

    private Boolean newArrival;

    private Boolean inStock;
}