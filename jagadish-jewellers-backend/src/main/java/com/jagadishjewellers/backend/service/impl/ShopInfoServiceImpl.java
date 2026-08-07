package com.jagadishjewellers.backend.service.impl;

import com.jagadishjewellers.backend.dto.ActivityLogCommand;
import com.jagadishjewellers.backend.dto.request.UpdateShopInfoRequest;
import com.jagadishjewellers.backend.dto.response.ShopInfoResponse;
import com.jagadishjewellers.backend.entity.AdminUser;
import com.jagadishjewellers.backend.entity.ShopInfo;
import com.jagadishjewellers.backend.enums.ActivityAction;
import com.jagadishjewellers.backend.enums.EntityType;
import com.jagadishjewellers.backend.exception.ResourceNotFoundException;
import com.jagadishjewellers.backend.mapper.ShopInfoMapper;
import com.jagadishjewellers.backend.repository.ShopInfoRepository;
import com.jagadishjewellers.backend.service.interfaces.ActivityLogService;
import com.jagadishjewellers.backend.service.interfaces.ShopInfoService;
import com.jagadishjewellers.backend.util.SecurityUtils;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class ShopInfoServiceImpl implements ShopInfoService {

    private final ShopInfoRepository shopInfoRepository;
    private final ShopInfoMapper shopInfoMapper;
    private final ActivityLogService activityLogService;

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
        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
                ActivityLogCommand.builder()
                        .performedById(currentAdmin.getId())
                        .performedByName(currentAdmin.getName())
                        .action(ActivityAction.UPDATE_SHOP_INFO)
                        .entityType(EntityType.SHOP_INFO)
                        .targetEntityId(shopInfo.getId())
                        .title("Shop Information Updated")
                        .description("Updated shop information.")
                        .build()
        );

        return shopInfoMapper.toResponse(shopInfo);
    }
}
