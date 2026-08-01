package com.jagadishjewellers.backend.mapper;

import com.jagadishjewellers.backend.config.MapperConfiguration;
import com.jagadishjewellers.backend.dto.request.CreateCategoryRequest;
import com.jagadishjewellers.backend.dto.request.UpdateCategoryRequest;
import com.jagadishjewellers.backend.dto.response.CategoryResponse;
import com.jagadishjewellers.backend.entity.Category;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(config = MapperConfiguration.class)
public interface CategoryMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "slug", ignore = true)
    @Mapping(target = "imageUrl", ignore = true)
    @Mapping(target = "productCount", ignore = true)
    @Mapping(target = "deleted", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Category toEntity(CreateCategoryRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "slug", ignore = true)
    @Mapping(target = "imageUrl", ignore = true)
    @Mapping(target = "productCount", ignore = true)
    @Mapping(target = "deleted", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntity(UpdateCategoryRequest request, @MappingTarget Category category);

    CategoryResponse toResponse(Category category);
}