package com.jagadishjewellers.backend.specification;

import com.jagadishjewellers.backend.entity.Product;
import com.jagadishjewellers.backend.enums.MetalType;
import com.jagadishjewellers.backend.enums.Purity;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.util.UUID;

public final class ProductSpecification {

    private ProductSpecification() {
    }

    public static Specification<Product> hasCategory(UUID categoryId) {
        return (root, query, cb) ->
                categoryId == null
                        ? null
                        : cb.equal(root.get("category").get("id"), categoryId);
    }

    public static Specification<Product> hasPurity(Purity purity) {
        return (root, query, cb) ->
                purity == null
                        ? null
                        : cb.equal(root.get("purity"), purity);
    }

    public static Specification<Product> hasMetal(MetalType metal) {
        return (root, query, cb) ->
                metal == null
                        ? null
                        : cb.equal(root.get("metal"), metal);
    }

    public static Specification<Product> isFeatured(Boolean featured) {
        return (root, query, cb) ->
                featured == null
                        ? null
                        : cb.equal(root.get("featured"), featured);
    }

    public static Specification<Product> isNewArrival(Boolean newArrival) {
        return (root, query, cb) ->
                newArrival == null
                        ? null
                        : cb.equal(root.get("newArrival"), newArrival);
    }

    public static Specification<Product> isInStock(Boolean inStock) {
        return (root, query, cb) ->
                inStock == null
                        ? null
                        : cb.equal(root.get("inStock"), inStock);
    }

    public static Specification<Product> grossWeightGreaterThanOrEqual(BigDecimal minWeight) {
        return (root, query, cb) ->
                minWeight == null
                        ? null
                        : cb.greaterThanOrEqualTo(root.get("grossWeight"), minWeight);
    }

    public static Specification<Product> grossWeightLessThanOrEqual(BigDecimal maxWeight) {
        return (root, query, cb) ->
                maxWeight == null
                        ? null
                        : cb.lessThanOrEqualTo(root.get("grossWeight"), maxWeight);
    }

    public static Specification<Product> search(String keyword) {

        if (keyword == null || keyword.isBlank()) {
            return null;
        }

        String search = "%" + keyword.trim().toLowerCase() + "%";

        return (root, query, cb) ->
                cb.or(
                        cb.like(cb.lower(root.get("code")), search),
                        cb.like(cb.lower(root.get("title")), search),
                        cb.like(cb.lower(root.get("subtitle")), search),
                        cb.like(cb.lower(root.get("description")), search)
                );
    }
}