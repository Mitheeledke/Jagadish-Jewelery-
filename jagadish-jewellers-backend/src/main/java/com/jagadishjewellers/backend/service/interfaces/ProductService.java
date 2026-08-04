package com.jagadishjewellers.backend.service.interfaces;

import com.jagadishjewellers.backend.dto.request.CreateProductRequest;
import com.jagadishjewellers.backend.dto.request.UpdateProductRequest;
import com.jagadishjewellers.backend.dto.response.ProductPageResponse;
import com.jagadishjewellers.backend.dto.response.ProductResponse;
import com.jagadishjewellers.backend.enums.MetalType;
import com.jagadishjewellers.backend.enums.Purity;

import java.math.BigDecimal;
import java.util.UUID;

public interface ProductService {

    ProductResponse create(CreateProductRequest request);

    ProductResponse update(UUID productId, UpdateProductRequest request);

    ProductResponse getById(UUID productId);

    ProductPageResponse getAll(
            String search,
            UUID categoryId,
            Purity purity,
            MetalType metal,
            BigDecimal minWeight,
            BigDecimal maxWeight,
            Boolean featured,
            Boolean newArrival,
            Boolean inStock,
            int page,
            int limit,
            String sort
    );

    void delete(UUID productId);

}