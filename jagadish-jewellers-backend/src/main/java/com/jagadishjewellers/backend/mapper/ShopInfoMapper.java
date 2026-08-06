package com.jagadishjewellers.backend.mapper;

import com.jagadishjewellers.backend.config.MapperConfiguration;
import com.jagadishjewellers.backend.dto.request.UpdateShopInfoRequest;
import com.jagadishjewellers.backend.dto.response.ShopInfoResponse;
import com.jagadishjewellers.backend.entity.ShopInfo;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(config = MapperConfiguration.class)
public interface ShopInfoMapper {

    ShopInfoResponse toResponse(ShopInfo shopInfo);

    void updateEntity(UpdateShopInfoRequest request,
                      @MappingTarget ShopInfo shopInfo);
}