package com.jagadishjewellers.backend.controller;

import com.jagadishjewellers.backend.dto.request.UpdatePricingRequest;
import com.jagadishjewellers.backend.dto.response.ApiResponse;
import com.jagadishjewellers.backend.dto.response.PricingResponse;
import com.jagadishjewellers.backend.service.interfaces.PricingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/pricing")
@RequiredArgsConstructor
public class PricingController {

    private final PricingService pricingService;

    @GetMapping
    public ResponseEntity<ApiResponse<PricingResponse>> getPricing() {
        ApiResponse<PricingResponse> response = ApiResponse.<PricingResponse>builder()
                .success(true)
                .message("Pricing details fetched successfully.")
                .data(pricingService.getPricing())
                .build();
                
        return ResponseEntity.ok(response);
    }

    @PutMapping
    @PreAuthorize("hasRole('ADMIN')") // Hardens routing layer directly at compilation level
    public ResponseEntity<ApiResponse<PricingResponse>> updatePricing(
            @Valid @RequestBody UpdatePricingRequest request,
            Authentication authentication
    ) {
        // Defensive check: Guard against configuration leaks turning into 500 crashes
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        PricingResponse response = pricingService.updatePricing(
                request,
                authentication.getName()
        );

        ApiResponse<PricingResponse> apiResponse = ApiResponse.<PricingResponse>builder()
                .success(true)
                .message("Pricing updated successfully.")
                .data(response)
                .build();

        return ResponseEntity.status(HttpStatus.ACCEPTED).body(apiResponse);
    }
}
