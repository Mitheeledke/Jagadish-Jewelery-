package com.jagadishjewellers.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProductPageResponse {

    private List<ProductSummaryResponse> items;

    private long total;

    private int page;

    private int limit;

    private int totalPages;
}