package com.jagadishjewellers.backend.dto.response;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
public class PricingResponse {

    private List<PricingRateResponse> rates;

    private BigDecimal defaultMakingChargePercent;

    private BigDecimal gstPercent;

    private String currency;

    private LocalDateTime lastUpdated;
}