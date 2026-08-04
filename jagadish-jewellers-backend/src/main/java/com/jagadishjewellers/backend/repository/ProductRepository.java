package com.jagadishjewellers.backend.repository;

import com.jagadishjewellers.backend.entity.Category;
import com.jagadishjewellers.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ProductRepository extends JpaRepository<Product, UUID>,
        JpaSpecificationExecutor<Product> {

    Optional<Product> findByCode(String code);

    boolean existsByCode(String code);

    boolean existsByCodeAndIdNot(String code, UUID id);

    List<Product> findAllByCategory(Category category);

    List<Product> findAllByFeaturedTrue();

    List<Product> findAllByNewArrivalTrue();

    List<Product> findAllByInStockTrue();

    List<Product> findAllByFeaturedTrueAndInStockTrue();

    List<Product> findAllByNewArrivalTrueAndInStockTrue();
}