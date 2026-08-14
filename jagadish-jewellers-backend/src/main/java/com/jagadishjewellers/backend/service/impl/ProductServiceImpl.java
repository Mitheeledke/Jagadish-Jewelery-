package com.jagadishjewellers.backend.service.impl;

import com.jagadishjewellers.backend.dto.ActivityLogCommand;
import com.jagadishjewellers.backend.dto.request.CreateProductRequest;
import com.jagadishjewellers.backend.dto.request.UpdateProductRequest;
import com.jagadishjewellers.backend.dto.response.ProductPageResponse;
import com.jagadishjewellers.backend.dto.response.ProductResponse;
import com.jagadishjewellers.backend.entity.AdminUser;
import com.jagadishjewellers.backend.entity.Category;
import com.jagadishjewellers.backend.entity.Product;
import com.jagadishjewellers.backend.entity.ProductImage;
import com.jagadishjewellers.backend.enums.ActivityAction;
import com.jagadishjewellers.backend.enums.EntityType;
import com.jagadishjewellers.backend.exception.DuplicateResourceException;
import com.jagadishjewellers.backend.exception.ResourceNotFoundException;
import com.jagadishjewellers.backend.mapper.ProductMapper;
import com.jagadishjewellers.backend.repository.CategoryRepository;
import com.jagadishjewellers.backend.repository.ProductRepository;
import com.jagadishjewellers.backend.service.interfaces.ActivityLogService;
import com.jagadishjewellers.backend.service.interfaces.ProductService;
import com.jagadishjewellers.backend.storage.dto.UploadResponse;
import com.jagadishjewellers.backend.storage.enums.BucketType;
import com.jagadishjewellers.backend.storage.service.StorageService;
import com.jagadishjewellers.backend.util.SecurityUtils;
import com.jagadishjewellers.backend.specification.ProductSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.util.CollectionUtils;
import org.springframework.util.StringUtils;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;
    private final CategoryRepository categoryRepository;
    private final StorageService storageService;
    private final ActivityLogService activityLogService;

    @Override
    public ProductResponse create(CreateProductRequest request) {
        validateProductCode(request.getCode(), null);

        Category category = getCategory(request.getCategoryId());

        Product product = productMapper.toEntity(request);
        product.setCategory(category);
        product.setFeatured(Boolean.TRUE.equals(request.getFeatured()));
        product.setNewArrival(Boolean.TRUE.equals(request.getNewArrival()));
        product.setInStock(request.getInStock() == null ? true : request.getInStock());
        product.setPrimaryImageIndex(request.getPrimaryImageIndex() == null ? 0 : request.getPrimaryImageIndex());
        product.setTags(request.getTags() == null ? new ArrayList<>() : new ArrayList<>(request.getTags()));

        Product savedProduct = productRepository.save(product);

        if (!CollectionUtils.isEmpty(request.getImages())) {
            List<UploadResponse> uploads = storageService.upload(
                    request.getImages(),
                    BucketType.PRODUCT
            );

            savedProduct.setImages(
                    buildProductImages(
                            savedProduct,
                            uploads,
                            savedProduct.getPrimaryImageIndex()
                    )
            );

            savedProduct = productRepository.save(savedProduct);
        }

        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
                ActivityLogCommand.builder()
                        .performedById(currentAdmin.getId())
                        .performedByName(currentAdmin.getName())
                        .action(ActivityAction.CREATE_PRODUCT)
                        .entityType(EntityType.PRODUCT)
                        .targetEntityId(savedProduct.getId())
                        .title("Product Created")
                        .description("Created product: " + savedProduct.getCode() + " - " + savedProduct.getTitle())
                        .build()
        );

        return productMapper.toResponse(savedProduct);
    }

    @Override
    public ProductResponse update(UUID productId, UpdateProductRequest request) {
        Product product = getProduct(productId);
        validateProductCode(request.getCode(), productId);

        Category category = getCategory(request.getCategoryId());

        productMapper.updateEntity(request, product);
        product.setCategory(category);
        product.setTags(request.getTags() == null ? new ArrayList<>() : new ArrayList<>(request.getTags()));

        if (request.getPrimaryImageIndex() != null) {
            product.setPrimaryImageIndex(request.getPrimaryImageIndex());
        }

        if (!CollectionUtils.isEmpty(request.getImages())) {
            List<ProductImage> oldImages = new ArrayList<>(product.getImages());

            List<UploadResponse> uploads = storageService.upload(
                    request.getImages(),
                    BucketType.PRODUCT
            );

            List<ProductImage> newImages = buildProductImages(
                    product,
                    uploads,
                    product.getPrimaryImageIndex()
            );

            product.getImages().clear();
            product.getImages().addAll(newImages);

            // Safe external storage cleanup after commit
            deleteImagesFromStorageAfterCommit(oldImages);
        }

        Product updatedProduct = productRepository.save(product);

        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
                ActivityLogCommand.builder()
                        .performedById(currentAdmin.getId())
                        .performedByName(currentAdmin.getName())
                        .action(ActivityAction.UPDATE_PRODUCT)
                        .entityType(EntityType.PRODUCT)
                        .targetEntityId(updatedProduct.getId())
                        .title("Product Updated")
                        .description("Updated product: " + updatedProduct.getCode() + " - " + updatedProduct.getTitle())
                        .build()
        );

        return productMapper.toResponse(updatedProduct);
    }

    @Override
    @Transactional(readOnly = true)
    public ProductResponse getById(UUID productId) {
        return productMapper.toResponse(getProduct(productId));
    }

    @Override
    @Transactional(readOnly = true)
    public ProductPageResponse getAll(
            String search,
            UUID categoryId,
            com.jagadishjewellers.backend.enums.Purity purity,
            com.jagadishjewellers.backend.enums.MetalType metal,
            BigDecimal minWeight,
            BigDecimal maxWeight,
            Boolean featured,
            Boolean newArrival,
            Boolean inStock,
            int page,
            int limit,
            String sort
    ) {
        Specification<Product> specification = Specification.where(ProductSpecification.search(search))
                .and(ProductSpecification.hasCategory(categoryId))
                .and(ProductSpecification.hasPurity(purity))
                .and(ProductSpecification.hasMetal(metal))
                .and(ProductSpecification.grossWeightGreaterThanOrEqual(minWeight))
                .and(ProductSpecification.grossWeightLessThanOrEqual(maxWeight))
                .and(ProductSpecification.isFeatured(featured))
                .and(ProductSpecification.isNewArrival(newArrival))
                .and(ProductSpecification.isInStock(inStock));
                
        if (specification == null) {
            specification = (root, query, cb) -> cb.conjunction();
        }
        Page<Product> result = productRepository.findAll(
                specification,
                createPageRequest(page, limit, sort)
        );

        return new ProductPageResponse(
                productMapper.toSummaryList(result.getContent()),
                result.getTotalElements(),
                Math.max(page, 0),
                Math.max(limit, 0),
                result.getTotalPages()
        );
    }

    @Override
    public void delete(UUID productId) {
        Product product = getProduct(productId);
        
        deleteProductImagesFromStorageAfterCommit(product);
        productRepository.delete(product);

        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
                ActivityLogCommand.builder()
                        .performedById(currentAdmin.getId())
                        .performedByName(currentAdmin.getName())
                        .action(ActivityAction.DELETE_PRODUCT)
                        .entityType(EntityType.PRODUCT)
                        .targetEntityId(product.getId())
                        .title("Product Deleted")
                        .description("Deleted product: " + product.getCode() + " - " + product.getTitle())
                        .build()
        );
    }

    private Product getProduct(UUID id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }

    private Category getCategory(UUID categoryId) {
        return categoryRepository.findById(categoryId)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
    }

    private void validateProductCode(String code, UUID existingProductId) {
        if (!StringUtils.hasText(code)) {
            return;
        }

        boolean alreadyExists = existingProductId == null
                ? productRepository.existsByCode(code)
                : productRepository.existsByCodeAndIdNot(code, existingProductId);

        if (alreadyExists) {
            throw new DuplicateResourceException("Product code already exists");
        }
    }

    private PageRequest createPageRequest(int page, int limit, String sort) {
        int pageIndex = Math.max(page, 0);
        int pageSize = limit <= 0 ? 10 : limit;
        Sort sortSpec = parseSort(sort);
        return PageRequest.of(pageIndex, pageSize, sortSpec);
    }

    private Sort parseSort(String sort) {
        if (!StringUtils.hasText(sort)) {
            return Sort.by(Sort.Direction.DESC, "createdAt");
        }

        String normalized = sort.trim();

        // Handle legacy/simple sort aliases used by mock API / frontend
        if (normalized.equalsIgnoreCase("newest")) {
            return Sort.by(Sort.Direction.DESC, "createdAt");
        }
        if (normalized.equalsIgnoreCase("oldest")) {
            return Sort.by(Sort.Direction.ASC, "createdAt");
        }
        if (normalized.equalsIgnoreCase("weight_desc")) {
            return Sort.by(Sort.Direction.DESC, "netWeight");
        }
        if (normalized.equalsIgnoreCase("weight_asc")) {
            return Sort.by(Sort.Direction.ASC, "netWeight");
        }
        if (normalized.equalsIgnoreCase("title")) {
            return Sort.by(Sort.Direction.ASC, "title");
        }

        String[] parts = normalized.split(",");
        String property = parts[0].trim();
        Sort.Direction direction = Sort.Direction.DESC;

        if (parts.length > 1) {
            try {
                direction = Sort.Direction.fromString(parts[1].trim());
            } catch (IllegalArgumentException ignored) {
                direction = Sort.Direction.DESC;
            }
        }

        if (!StringUtils.hasText(property)) {
            property = "createdAt";
        }

        // Validate property exists on Product entity to avoid PropertyReferenceException
        Set<String> validProperties = Set.of("id", "code", "title", "subtitle", "purity", "metal",
                "grossWeight", "netWeight", "gemstoneWeight", "gemstoneDetails",
                "makingChargeType", "makingChargeValue", "description", "featured",
                "newArrival", "inStock", "primaryImageIndex", "createdAt", "updatedAt");
        if (!validProperties.contains(property)) {
            property = "createdAt";
        }

        return Sort.by(direction, property);
    }

    private List<ProductImage> buildProductImages(Product product,
                                                  List<UploadResponse> uploads,
                                                  Integer primaryImageIndex) {
        if (CollectionUtils.isEmpty(uploads)) {
            return new ArrayList<>();
        }

        int primaryIndex = primaryImageIndex == null || primaryImageIndex < 0
                ? 0
                : primaryImageIndex;
        primaryIndex = Math.min(primaryIndex, uploads.size() - 1);

        List<ProductImage> images = new ArrayList<>();

        for (int i = 0; i < uploads.size(); i++) {
            UploadResponse uploadResponse = uploads.get(i);
            ProductImage image = new ProductImage();
            image.setProduct(product);
            image.setImageUrl(uploadResponse.getUrl());
            image.setAltText(product.getTitle());
            image.setDisplayOrder(i);
            image.setPrimary(i == primaryIndex);
            images.add(image);
        }

        return images;
    }

    private void deleteProductImagesFromStorageAfterCommit(Product product) {
        if (product.getImages() == null || product.getImages().isEmpty()) {
            return;
        }

        List<String> urls = product.getImages().stream()
                .map(ProductImage::getImageUrl)
                .filter(StringUtils::hasText)
                .toList();

        executePostCommit(() -> storageService.delete(urls));
    }

    private void deleteImagesFromStorageAfterCommit(List<ProductImage> images) {
        if (CollectionUtils.isEmpty(images)) {
            return;
        }

        List<String> urls = images.stream()
                .map(ProductImage::getImageUrl)
                .filter(StringUtils::hasText)
                .toList();

        executePostCommit(() -> storageService.delete(urls));
    }

    private void executePostCommit(Runnable task) {
        if (TransactionSynchronizationManager.isSynchronizationActive()) {
            TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
                @Override
                public void afterCommit() {
                    task.run();
                }
            });
        } else {
            task.run();
        }
    }
}