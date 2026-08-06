package com.jagadishjewellers.backend.service.impl;

import com.jagadishjewellers.backend.dto.request.UpdateShopInfoRequest;
import com.jagadishjewellers.backend.dto.response.ShopInfoResponse;
import com.jagadishjewellers.backend.entity.ShopInfo;
import com.jagadishjewellers.backend.exception.ResourceNotFoundException;
import com.jagadishjewellers.backend.mapper.ShopInfoMapper;
import com.jagadishjewellers.backend.repository.ShopInfoRepository;
import com.jagadishjewellers.backend.service.interfaces.ShopInfoService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class ShopInfoServiceImpl implements ShopInfoService {

    private final ShopInfoRepository shopInfoRepository;
    private final ShopInfoMapper shopInfoMapper;

    @Override
    @Transactional(readOnly = true)
    public ShopInfoResponse getShopInfo() {
        ShopInfo shopInfo = shopInfoRepository
                .findFirstByDeletedFalse()
                .orElseThrow(() -> new ResourceNotFoundException("Shop information configuration not found."));

        return shopInfoMapper.toResponse(shopInfo);
    }

    @Override
    public ShopInfoResponse updateShopInfo(UpdateShopInfoRequest request, String updatedBy) {
        // Create singleton configuration if absent
        ShopInfo shopInfo = shopInfoRepository
                .findFirstByDeletedFalse()
                .orElseGet(() -> {
                    ShopInfo newShop = new ShopInfo();
                    newShop.setCreatedBy(updatedBy);
                    return newShop;
                });

        // 2. Map payload parameters cleanly over the managed entity
        shopInfoMapper.updateEntity(request, shopInfo);

        // 3. Keep audit fields tightly synchronized
        if (shopInfo.getCreatedBy() == null) {
            shopInfo.setCreatedBy(updatedBy);
        }
        shopInfo.setUpdatedBy(updatedBy);

        // 4. Persist database state explicitly
        shopInfo = shopInfoRepository.save(shopInfo);

        return shopInfoMapper.toResponse(shopInfo);
    }
}
