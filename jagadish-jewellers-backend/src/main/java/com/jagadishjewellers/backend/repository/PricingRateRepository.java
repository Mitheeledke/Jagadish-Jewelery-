package com.jagadishjewellers.backend.repository;

import com.jagadishjewellers.backend.entity.PricingRate;
import com.jagadishjewellers.backend.enums.MetalType;
import com.jagadishjewellers.backend.enums.Purity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface PricingRateRepository extends JpaRepository<PricingRate, UUID> {

    List<PricingRate> findByPricingConfigIdAndDeletedFalseOrderByMetalTypeAscPurityAsc(UUID pricingConfigId);

    Optional<PricingRate> findByPricingConfigIdAndMetalTypeAndPurityAndDeletedFalse(
            UUID pricingConfigId,
            MetalType metalType,
            Purity purity
    );

    boolean existsByPricingConfigIdAndMetalTypeAndPurityAndDeletedFalse(
            UUID pricingConfigId,
            MetalType metalType,
            Purity purity
    );

}