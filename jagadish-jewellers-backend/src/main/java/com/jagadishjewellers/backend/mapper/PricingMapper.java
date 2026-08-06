package com.jagadishjewellers.backend.mapper;

import com.jagadishjewellers.backend.config.MapperConfiguration;
import com.jagadishjewellers.backend.dto.request.PricingRateRequest;
import com.jagadishjewellers.backend.dto.response.PricingRateResponse;
import com.jagadishjewellers.backend.dto.response.PricingResponse;
import com.jagadishjewellers.backend.entity.PricingConfig;
import com.jagadishjewellers.backend.entity.PricingRate;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(config = MapperConfiguration.class)
public interface PricingMapper {

    PricingRate toEntity(PricingRateRequest request);

    void updateEntity(PricingRateRequest request,
                      @MappingTarget PricingRate pricingRate);

    @Mapping(target = "lastUpdated", source = "updatedAt")
    PricingRateResponse toResponse(PricingRate pricingRate);

    List<PricingRateResponse> toResponseList(List<PricingRate> pricingRates);

    @Mapping(target = "rates", ignore = true)
    @Mapping(target = "lastUpdated", source = "updatedAt")
    PricingResponse toResponse(PricingConfig pricingConfig);
}