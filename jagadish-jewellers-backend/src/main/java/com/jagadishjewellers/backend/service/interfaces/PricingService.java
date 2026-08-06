package com.jagadishjewellers.backend.service.interfaces;

import com.jagadishjewellers.backend.dto.request.UpdatePricingRequest;
import com.jagadishjewellers.backend.dto.response.PricingResponse;

public interface PricingService {

    PricingResponse getPricing();

    PricingResponse updatePricing(UpdatePricingRequest request, String updatedBy);

}