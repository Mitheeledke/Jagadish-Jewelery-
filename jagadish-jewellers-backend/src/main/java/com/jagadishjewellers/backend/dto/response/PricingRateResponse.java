package com.jagadishjewellers.backend.dto.response;

import com.jagadishjewellers.backend.enums.MetalType;
import com.jagadishjewellers.backend.enums.Purity;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
public class PricingRateResponse {

    private UUID id;

    private MetalType metalType;

    private Purity purity;

    private BigDecimal ratePerGram;

    private String currency;

    private String updatedBy;

    private LocalDateTime lastUpdated;
}