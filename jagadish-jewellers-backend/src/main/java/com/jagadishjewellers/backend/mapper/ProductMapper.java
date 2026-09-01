package com.jagadishjewellers.backend.mapper;

import com.jagadishjewellers.backend.config.MapperConfiguration;
import com.jagadishjewellers.backend.dto.request.CreateProductRequest;
import com.jagadishjewellers.backend.dto.request.UpdateProductRequest;
import com.jagadishjewellers.backend.dto.response.ProductResponse;
import com.jagadishjewellers.backend.dto.response.ProductSummaryResponse;
import com.jagadishjewellers.backend.entity.Product;
import com.jagadishjewellers.backend.entity.ProductImage;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(config = MapperConfiguration.class)
public interface ProductMapper {


    @Mapping(target = "categoryId", source = "category.id")
    @Mapping(target = "categoryName", source = "category.name")
    @Mapping(target = "imageUrls", expression = "java(mapImageUrls(product.getImages()))")
    ProductResponse toResponse(Product product);

    @Mapping(target = "categoryName", source = "category.name")
    @Mapping(target = "primaryImageUrl", expression = "java(getPrimaryImage(product.getImages()))")
    ProductSummaryResponse toSummary(Product product);

    List<ProductResponse> toResponseList(List<Product> products);

    List<ProductSummaryResponse> toSummaryList(List<Product> products);

    default List<String> mapImageUrls(List<ProductImage> images) {
        if (images == null) {
            return List.of();
        }

        return images.stream()
                .map(ProductImage::getImageUrl)
                .toList();
    }

    default String getPrimaryImage(List<ProductImage> images) {

        if (images == null || images.isEmpty()) {
            return null;
        }

        return images.stream()
                .filter(ProductImage::getPrimary)
                .map(ProductImage::getImageUrl)
                .findFirst()
                .orElse(images.get(0).getImageUrl());
    }
        @Mapping(target = "id", ignore = true)
        @Mapping(target = "category", ignore = true)
        @Mapping(target = "images", ignore = true)
        @Mapping(target = "deleted", ignore = true)
        @Mapping(target = "createdAt", ignore = true)
        @Mapping(target = "updatedAt", ignore = true)
        Product toEntity(CreateProductRequest request);


        @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
        @Mapping(target = "id", ignore = true)
        @Mapping(target = "category", ignore = true)
        @Mapping(target = "images", ignore = true)
        @Mapping(target = "deleted", ignore = true)
        @Mapping(target = "createdAt", ignore = true)
        @Mapping(target = "updatedAt", ignore = true)
        void updateEntity(UpdateProductRequest request,
                 @MappingTarget Product product);
}