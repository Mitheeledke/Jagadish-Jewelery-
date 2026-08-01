package com.jagadishjewellers.backend.controller;

import com.jagadishjewellers.backend.dto.request.CreateCategoryRequest;
import com.jagadishjewellers.backend.dto.request.UpdateCategoryRequest;
import com.jagadishjewellers.backend.dto.response.ApiResponse;
import com.jagadishjewellers.backend.dto.response.CategoryResponse;
import com.jagadishjewellers.backend.service.interfaces.CategoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryService categoryService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CategoryResponse> createCategory(
            @ModelAttribute @Valid CreateCategoryRequest request) {

        return ApiResponse.success(
                categoryService.createCategory(request)
        );
    }

    @PutMapping(value = "/{categoryId}",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ApiResponse<CategoryResponse> updateCategory(
            @PathVariable UUID categoryId,
            @ModelAttribute @Valid UpdateCategoryRequest request) {

        return ApiResponse.success(
                categoryService.updateCategory(categoryId, request)
        );
    }

    @GetMapping("/{categoryId}")
    public ApiResponse<CategoryResponse> getCategory(
            @PathVariable UUID categoryId) {

        return ApiResponse.success(
                categoryService.getCategoryById(categoryId)
        );
    }

    @GetMapping("/slug/{slug}")
    public ApiResponse<CategoryResponse> getCategoryBySlug(
            @PathVariable String slug) {

        return ApiResponse.success(
                categoryService.getCategoryBySlug(slug)
        );
    }

    @GetMapping
    public ApiResponse<List<CategoryResponse>> getAllCategories() {

        return ApiResponse.success(
                categoryService.getAllCategories()
        );
    }

    @GetMapping("/active")
    public ApiResponse<List<CategoryResponse>> getActiveCategories() {

        return ApiResponse.success(
                categoryService.getActiveCategories()
        );
    }

    @PatchMapping("/{categoryId}/status")
    public ApiResponse<CategoryResponse> updateStatus(
            @PathVariable UUID categoryId,
            @RequestParam Boolean active) {

        return ApiResponse.success(
                categoryService.updateCategoryStatus(categoryId, active)
        );
    }

    @DeleteMapping("/{categoryId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCategory(
            @PathVariable UUID categoryId) {

        categoryService.deleteCategory(categoryId);
    }
}