package com.jagadishjewellers.backend.service.impl;

import com.jagadishjewellers.backend.dto.ActivityLogCommand;
import com.jagadishjewellers.backend.dto.request.PricingRateRequest;
import com.jagadishjewellers.backend.dto.request.UpdatePricingRequest;
import com.jagadishjewellers.backend.dto.response.PricingResponse;
import com.jagadishjewellers.backend.entity.AdminUser;
import com.jagadishjewellers.backend.entity.PricingConfig;
import com.jagadishjewellers.backend.entity.PricingRate;
import com.jagadishjewellers.backend.enums.ActivityAction;
import com.jagadishjewellers.backend.enums.EntityType;
import com.jagadishjewellers.backend.exception.BadRequestException;
import com.jagadishjewellers.backend.exception.ResourceNotFoundException;
import com.jagadishjewellers.backend.mapper.PricingMapper;
import com.jagadishjewellers.backend.repository.PricingConfigRepository;
import com.jagadishjewellers.backend.repository.PricingRateRepository;
import com.jagadishjewellers.backend.service.interfaces.ActivityLogService;
import com.jagadishjewellers.backend.service.interfaces.PricingService;
import com.jagadishjewellers.backend.util.SecurityUtils;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class PricingServiceImpl implements PricingService {

    private final PricingConfigRepository pricingConfigRepository;
    private final PricingRateRepository pricingRateRepository;
    private final PricingMapper pricingMapper;
    private final ActivityLogService activityLogService;

    @Override
    @Transactional(readOnly = true)
    public PricingResponse getPricing() {
        PricingConfig pricingConfig = pricingConfigRepository
                .findFirstByDeletedFalse()
                .orElseThrow(() -> new ResourceNotFoundException("Pricing configuration not found."));

        PricingResponse response = pricingMapper.toResponse(pricingConfig);
        
        List<PricingRate> activeRates = pricingRateRepository
                .findByPricingConfigIdAndDeletedFalseOrderByMetalTypeAscPurityAsc(pricingConfig.getId());
                
        response.setRates(pricingMapper.toResponseList(activeRates));
        return response;
    }

    @Override
    public PricingResponse updatePricing(UpdatePricingRequest request, String updatedBy) {
        validateDuplicateRates(request);

        // 1. Fetch or initialize config safely
        PricingConfig pricingConfig = pricingConfigRepository
                .findFirstByDeletedFalse()
                .orElseGet(() -> {
                    PricingConfig newConfig = new PricingConfig();
                    newConfig.setDeleted(false);
                    newConfig.setCreatedBy(updatedBy);
                    return newConfig;
                });

        pricingConfig.setDefaultMakingChargePercent(request.getDefaultMakingChargePercent());
        pricingConfig.setGstPercent(request.getGstPercent());
        pricingConfig.setCurrency(request.getCurrency());
        pricingConfig.setUpdatedBy(updatedBy);

        // Save immediately to guarantee an ID exists for new configurations
        pricingConfig = pricingConfigRepository.save(pricingConfig);
        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
                ActivityLogCommand.builder()
                        .performedById(currentAdmin.getId())
                        .performedByName(currentAdmin.getName())
                        .action(ActivityAction.UPDATE_PRICING)
                        .entityType(EntityType.PRICING)
                        .targetEntityId(pricingConfig.getId())
                        .title("Pricing Updated")
                        .description(
        "Updated GST to "
                + pricingConfig.getGstPercent()
                + "%, default making charge to "
                + pricingConfig.getDefaultMakingChargePercent()
                + "%, currency to "
                + pricingConfig.getCurrency()
                + "% and "
                + pricingConfig.getRates().size()
                + " metal rate(s)."
)
                        .build()
        );

        // 2. Optimized Bulk Batch Sync
        syncPricingRatesOptimized(pricingConfig, request, updatedBy);

        // 3. Build response
        PricingResponse response = pricingMapper.toResponse(pricingConfig);
        List<PricingRate> currentRates = pricingRateRepository
                .findByPricingConfigIdAndDeletedFalseOrderByMetalTypeAscPurityAsc(pricingConfig.getId());
        response.setRates(pricingMapper.toResponseList(currentRates));

        return response;
    }

    private void validateDuplicateRates(UpdatePricingRequest request) {
        if (request.getRates() == null || request.getRates().isEmpty()) {
            throw new BadRequestException("Pricing rates list cannot be empty.");
        }
        
        Set<String> uniqueRates = new HashSet<>();
        for (PricingRateRequest rate : request.getRates()) {
            String key = rate.getMetalType() + "_" + rate.getPurity();
            if (!uniqueRates.add(key)) {
                throw new BadRequestException("Duplicate pricing rate found for " + rate.getMetalType() + " " + rate.getPurity());
            }
        }
    }

    private void syncPricingRatesOptimized(PricingConfig pricingConfig, UpdatePricingRequest request, String updatedBy) {
        // Fetch all current database rates for this config in exactly ONE network trip
        List<PricingRate> existingRates = pricingRateRepository
                .findByPricingConfigIdAndDeletedFalseOrderByMetalTypeAscPurityAsc(pricingConfig.getId());

        // Map existing data to a fast-lookup map hash: "GOLD_22K" -> Entity
        Map<String, PricingRate> existingRateMap = existingRates.stream()
                .collect(Collectors.toMap(
                        rate -> rate.getMetalType() + "_" + rate.getPurity(),
                        rate -> rate,
                        (existing, replacing) -> existing // Guard fallback
                ));

        List<PricingRate> entitiesToSave = new ArrayList<>();
        Set<String> incomingKeys = new HashSet<>();

        // Process additions and modifications
        for (PricingRateRequest requestRate : request.getRates()) {
            String key = requestRate.getMetalType() + "_" + requestRate.getPurity();
            incomingKeys.add(key);

            PricingRate pricingRate = existingRateMap.get(key);

            if (pricingRate == null) {
                // New record addition
                pricingRate = pricingMapper.toEntity(requestRate);
                pricingRate.setPricingConfig(pricingConfig);
                pricingRate.setCreatedBy(updatedBy);
                pricingRate.setDeleted(false);
            } else {
                // Existing record update via MapStruct
                pricingMapper.updateEntity(requestRate, pricingRate);
            }

            pricingRate.setCurrency(request.getCurrency());
            pricingRate.setUpdatedBy(updatedBy);
            entitiesToSave.add(pricingRate);
        }

        // Process removals (Soft-delete any entry present in DB but missing from the payload)
        for (PricingRate dbRate : existingRates) {
            String dbKey = dbRate.getMetalType() + "_" + dbRate.getPurity();
            if (!incomingKeys.contains(dbKey)) {
                dbRate.setDeleted(true);
                dbRate.setUpdatedBy(updatedBy);
                entitiesToSave.add(dbRate);
            }
        }

        // Batch execution in ONE transaction block
        if (!entitiesToSave.isEmpty()) {
            pricingRateRepository.saveAll(entitiesToSave);
        }
    }
}
