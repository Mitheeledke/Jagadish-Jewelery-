package com.jagadishjewellers.backend.repository;

import com.jagadishjewellers.backend.entity.Product;
import com.jagadishjewellers.backend.entity.ProductImage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ProductImageRepository extends JpaRepository<ProductImage, UUID> {

    List<ProductImage> findAllByProductOrderByDisplayOrderAsc(Product product);

    Optional<ProductImage> findByProductAndPrimaryTrue(Product product);

    long countByProduct(Product product);

    void deleteAllByProduct(Product product);
}