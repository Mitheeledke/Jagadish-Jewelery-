package com.jagadishjewellers.backend.controller;

import com.jagadishjewellers.backend.dto.request.CreateProductRequest;
import com.jagadishjewellers.backend.dto.request.UpdateProductRequest;
import com.jagadishjewellers.backend.dto.response.ApiResponse;
import com.jagadishjewellers.backend.dto.response.ProductPageResponse;
import com.jagadishjewellers.backend.dto.response.ProductResponse;
import com.jagadishjewellers.backend.enums.MetalType;
import com.jagadishjewellers.backend.enums.Purity;
import com.jagadishjewellers.backend.service.interfaces.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<ApiResponse<ProductResponse>> createProduct(
            @Valid @ModelAttribute CreateProductRequest request) {

        ProductResponse response = productService.create(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(
                        "Product created successfully",
                        response
                ));
    }

    @PutMapping(value = "/{productId}", consumes = {"multipart/form-data"})
    public ResponseEntity<ApiResponse<ProductResponse>> updateProduct(
            @PathVariable UUID productId,
            @Valid @ModelAttribute UpdateProductRequest request) {

        ProductResponse response =
                productService.update(productId, request);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Product updated successfully",
                        response
                )
        );
    }

    @GetMapping("/{productId}")
    public ResponseEntity<ApiResponse<ProductResponse>> getProductById(
            @PathVariable UUID productId) {

        return ResponseEntity.ok(
                ApiResponse.success(
                        productService.getById(productId)
                )
        );
    }

    @GetMapping
    public ResponseEntity<ApiResponse<ProductPageResponse>> getAllProducts(

            @RequestParam(required = false) String search,

            @RequestParam(required = false) UUID categoryId,

            @RequestParam(required = false) Purity purity,

            @RequestParam(required = false) MetalType metal,

            @RequestParam(required = false) BigDecimal minWeight,

            @RequestParam(required = false) BigDecimal maxWeight,

            @RequestParam(required = false) Boolean featured,

            @RequestParam(required = false) Boolean newArrival,

            @RequestParam(required = false) Boolean inStock,

            @RequestParam(defaultValue = "0") int page,

            @RequestParam(defaultValue = "10") int limit,

            @RequestParam(defaultValue = "createdAt,DESC") String sort) {

        ProductPageResponse response =
                productService.getAll(
                        search,
                        categoryId,
                        purity,
                        metal,
                        minWeight,
                        maxWeight,
                        featured,
                        newArrival,
                        inStock,
                        page,
                        limit,
                        sort
                );

        return ResponseEntity.ok(
                ApiResponse.success(response)
        );
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<ApiResponse<Void>> deleteProduct(
            @PathVariable UUID productId) {

        productService.delete(productId);

        return ResponseEntity.ok(
                ApiResponse.success(
                        "Product deleted successfully",
                        null
                )
        );
    }
}