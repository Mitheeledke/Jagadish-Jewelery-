package com.jagadishjewellers.backend.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
public class UpdatePricingRequest {

    @NotNull(message = "Default making charge percentage is required.")
    @DecimalMin(value = "0.00", message = "Default making charge percentage cannot be negative.")
    @DecimalMax(value = "100.00", message = "Default making charge percentage cannot exceed 100.")
    private BigDecimal defaultMakingChargePercent;

    @NotNull(message = "GST percentage is required.")
    @DecimalMin(value = "0.00", message = "GST percentage cannot be negative.")
    @DecimalMax(value = "100.00", message = "GST percentage cannot exceed 100.")
    private BigDecimal gstPercent;

    @NotBlank(message = "Currency is required.")
    private String currency;

    @Valid
    @NotEmpty(message = "At least one pricing rate is required.")
    private List<PricingRateRequest> rates;
}