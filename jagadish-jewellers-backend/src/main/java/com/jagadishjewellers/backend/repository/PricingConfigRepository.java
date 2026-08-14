package com.jagadishjewellers.backend.repository;

import com.jagadishjewellers.backend.entity.PricingConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;
import java.util.UUID;

public interface PricingConfigRepository extends JpaRepository<PricingConfig, UUID> {

    @Query("SELECT p FROM PricingConfig p WHERE p.deleted = false ORDER BY p.createdAt DESC")
    Optional<PricingConfig> findFirstActive();

    boolean existsByDeletedFalse();

}