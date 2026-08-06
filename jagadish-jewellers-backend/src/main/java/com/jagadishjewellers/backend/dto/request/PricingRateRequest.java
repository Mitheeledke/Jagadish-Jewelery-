package com.jagadishjewellers.backend.dto.request;

import com.jagadishjewellers.backend.enums.MetalType;
import com.jagadishjewellers.backend.enums.Purity;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class PricingRateRequest {

    @NotNull(message = "Metal type is required.")
    private MetalType metalType;

    @NotNull(message = "Purity is required.")
    private Purity purity;

    @NotNull(message = "Rate per gram is required.")
    @DecimalMin(value = "0.01", message = "Rate per gram must be greater than zero.")
    private BigDecimal ratePerGram;
}