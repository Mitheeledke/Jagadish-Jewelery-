package com.jagadishjewellers.backend.service.impl;

import com.jagadishjewellers.backend.dto.ActivityLogCommand;
import com.jagadishjewellers.backend.dto.request.CreateCategoryRequest;
import com.jagadishjewellers.backend.dto.request.UpdateCategoryRequest;
import com.jagadishjewellers.backend.dto.response.CategoryResponse;
import com.jagadishjewellers.backend.entity.AdminUser;
import com.jagadishjewellers.backend.entity.Category;
import com.jagadishjewellers.backend.enums.ActivityAction;
import com.jagadishjewellers.backend.enums.EntityType;
import com.jagadishjewellers.backend.exception.DuplicateResourceException;
import com.jagadishjewellers.backend.exception.ResourceNotFoundException;
import com.jagadishjewellers.backend.mapper.CategoryMapper;
import com.jagadishjewellers.backend.repository.CategoryRepository;
import com.jagadishjewellers.backend.service.interfaces.ActivityLogService;
import com.jagadishjewellers.backend.service.interfaces.CategoryService;
import com.jagadishjewellers.backend.storage.dto.UploadResponse;
import com.jagadishjewellers.backend.storage.enums.BucketType;
import com.jagadishjewellers.backend.storage.service.StorageService;
import com.jagadishjewellers.backend.util.SecurityUtils;
import com.jagadishjewellers.backend.util.SlugUtil;
import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;
    private final StorageService storageService;
    private final SlugUtil slugUtil;
    private final ActivityLogService activityLogService;

    @Override
    public CategoryResponse createCategory(CreateCategoryRequest request) {

        validateCategoryName(request.getName());

        Category category = categoryMapper.toEntity(request);

        category.setSlug(generateUniqueSlug(null,request.getName()));

        if (request.getImage() != null && !request.getImage().isEmpty()) {
            UploadResponse uploadResponse = storageService.upload(
                    request.getImage(),
                    BucketType.CATEGORY
            );

            category.setImageUrl(uploadResponse.getUrl());
        }

        categoryRepository.save(category);
        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
                ActivityLogCommand.builder()
                        .performedById(currentAdmin.getId())
                        .performedByName(currentAdmin.getName())
                        .action(ActivityAction.CREATE_CATEGORY)
                        .entityType(EntityType.CATEGORY)
                        .targetEntityId(category.getId())
                        .title("Category Created")
                        .description(
                                "Created category: "
                                        + category.getName()
                        )
                        .build()
        );

        return categoryMapper.toResponse(category);
    }

    @Override
    public CategoryResponse updateCategory(UUID categoryId,
                                        UpdateCategoryRequest request) {

        Category category = getCategory(categoryId);

        validateCategoryName(categoryId, request.getName());

        // 1. STORE OLD IMAGE URL BEFORE MAPPER OVERWRITES IT!
        String oldImageUrl = category.getImageUrl();

        // 2. Map new incoming request fields onto the category
        categoryMapper.updateEntity(request, category);

        category.setSlug(generateUniqueSlug(categoryId, request.getName()));

        // 3. Handle image replace logic
        if (request.getImage() != null && !request.getImage().isEmpty()) {

            // Delete previous image using the saved oldImageUrl string
            if (StringUtils.hasText(oldImageUrl)) {
                try {
                    storageService.delete(oldImageUrl);
                } catch (Exception e) {
                    // Optional: log warning if old file was already missing in Supabase
                }
            }

            // Upload new image
            UploadResponse uploadResponse = storageService.upload(
                    request.getImage(),
                    BucketType.CATEGORY
            );

            category.setImageUrl(uploadResponse.getUrl());
        }

        categoryRepository.save(category);
        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
                ActivityLogCommand.builder()
                        .performedById(currentAdmin.getId())
                        .performedByName(currentAdmin.getName())
                        .action(ActivityAction.UPDATE_CATEGORY)
                        .entityType(EntityType.CATEGORY)
                        .targetEntityId(category.getId())
                        .title("Category Updated")
                        .description("Updated category: " + category.getName())
                        .build()
        );

        return categoryMapper.toResponse(category);
    }

    @Override
    @Transactional(readOnly = true)
    public CategoryResponse getCategoryById(UUID categoryId) {

        return categoryMapper.toResponse(
                getCategory(categoryId)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public CategoryResponse getCategoryBySlug(String slug) {

        return categoryMapper.toResponse(
                categoryRepository.findBySlug(slug)
                        .orElseThrow(() ->
                                new ResourceNotFoundException("Category not found"))
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<CategoryResponse> getAllCategories() {

        return categoryRepository.findAllByOrderByDisplayOrderAsc()
                .stream()
                .map(categoryMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<CategoryResponse> getActiveCategories() {

        return categoryRepository.findAllByActiveTrueOrderByDisplayOrderAsc()
                .stream()
                .map(categoryMapper::toResponse)
                .toList();
    }

    @Override
    public void deleteCategory(UUID categoryId) {

        Category category = getCategory(categoryId);

        if (StringUtils.hasText(category.getImageUrl())) {
            // try{
            storageService.delete(category.getImageUrl());
            // }catch(Exception e){
            //     log.warn("Could not delete image from Supabase Storage for URL: {}. Cause: {}", 
            //          category.getImageUrl(), e.getMessage());
            // }
        }

        categoryRepository.delete(category);
        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
                ActivityLogCommand.builder()
                        .performedById(currentAdmin.getId())
                        .performedByName(currentAdmin.getName())
                        .action(ActivityAction.DELETE_CATEGORY)
                        .entityType(EntityType.CATEGORY)
                        .targetEntityId(category.getId())
                        .title("Category Deleted")
                        .description(
                                "Deleted category: "
                                        + category.getName()
                        )
                        .build()
        );
    }

    @Override
    public CategoryResponse updateCategoryStatus(UUID categoryId,
                                                 Boolean active) {

        Category category = getCategory(categoryId);

        category.setActive(active);

        return categoryMapper.toResponse(
                categoryRepository.save(category)
        );
    }

    private Category getCategory(UUID id) {

        return categoryRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category not found"));
    }

    private void validateCategoryName(String name) {

        if (categoryRepository.existsByNameIgnoreCase(name)) {
            throw new DuplicateResourceException("Category already exists");
        }
    }

    private void validateCategoryName(UUID id,
                                      String name) {

        if (categoryRepository.existsByNameIgnoreCaseAndIdNot(name,id)) {
            throw new DuplicateResourceException("Category already exists");
        }
    }

    private String generateUniqueSlug(UUID id, String name) {
        String slug = slugUtil.slugify(name);
        boolean slugExists = (id == null) 
            ? categoryRepository.existsBySlug(slug) 
            : categoryRepository.existsBySlugAndIdNot(slug, id);

        if (!slugExists) {
            return slug;
        }

        return slug + "-" + UUID.randomUUID().toString().substring(0, 8);
    }   
}