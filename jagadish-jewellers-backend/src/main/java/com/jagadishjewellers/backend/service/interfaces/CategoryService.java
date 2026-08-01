package com.jagadishjewellers.backend.service.interfaces;

import com.jagadishjewellers.backend.dto.request.CreateCategoryRequest;
import com.jagadishjewellers.backend.dto.request.UpdateCategoryRequest;
import com.jagadishjewellers.backend.dto.response.CategoryResponse;

import java.util.List;
import java.util.UUID;

public interface CategoryService {

    CategoryResponse createCategory(CreateCategoryRequest request);

    CategoryResponse updateCategory(UUID categoryId, UpdateCategoryRequest request);

    CategoryResponse getCategoryById(UUID categoryId);

    CategoryResponse getCategoryBySlug(String slug);

    List<CategoryResponse> getAllCategories();

    List<CategoryResponse> getActiveCategories();

    void deleteCategory(UUID categoryId);

    CategoryResponse updateCategoryStatus(UUID categoryId, Boolean active);
}