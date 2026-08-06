package com.jagadishjewellers.backend.repository;

import com.jagadishjewellers.backend.entity.PricingConfig;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface PricingConfigRepository extends JpaRepository<PricingConfig, UUID> {

    Optional<PricingConfig> findFirstByDeletedFalse();

    boolean existsByDeletedFalse();

}