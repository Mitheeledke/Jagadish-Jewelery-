package com.jagadishjewellers.backend.service.interfaces;

import com.jagadishjewellers.backend.dto.request.UpdateShopInfoRequest;
import com.jagadishjewellers.backend.dto.response.ShopInfoResponse;

public interface ShopInfoService {

    ShopInfoResponse getShopInfo();

    ShopInfoResponse updateShopInfo(UpdateShopInfoRequest request, String updatedBy);

}