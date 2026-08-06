package com.jagadishjewellers.backend.controller;

import com.jagadishjewellers.backend.dto.request.UpdateShopInfoRequest;
import com.jagadishjewellers.backend.dto.response.ApiResponse;
import com.jagadishjewellers.backend.dto.response.ShopInfoResponse;
import com.jagadishjewellers.backend.service.interfaces.ShopInfoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/shop-info")
@RequiredArgsConstructor
public class ShopInfoController {

    private final ShopInfoService shopInfoService;

    @GetMapping
    public ApiResponse<ShopInfoResponse> getShopInfo() {

        return ApiResponse.<ShopInfoResponse>builder()
                .success(true)
                .message("Shop information fetched successfully.")
                .data(shopInfoService.getShopInfo())
                .build();
    }

    @PutMapping
    public ApiResponse<ShopInfoResponse> updateShopInfo(
            @Valid @RequestBody UpdateShopInfoRequest request,
            Authentication authentication
    ) {

        ShopInfoResponse response = shopInfoService.updateShopInfo(
                request,
                authentication.getName()
        );

        return ApiResponse.<ShopInfoResponse>builder()
                .success(true)
                .message("Shop information updated successfully.")
                .data(response)
                .build();
    }
}