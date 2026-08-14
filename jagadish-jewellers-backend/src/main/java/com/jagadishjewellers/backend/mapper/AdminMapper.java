package com.jagadishjewellers.backend.mapper;

import com.jagadishjewellers.backend.config.MapperConfiguration;
import com.jagadishjewellers.backend.dto.request.CreateAdminRequest;
import com.jagadishjewellers.backend.dto.request.UpdateAdminRequest;
import com.jagadishjewellers.backend.dto.response.AdminResponse;
import com.jagadishjewellers.backend.entity.AdminUser;

import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

@Mapper(config = MapperConfiguration.class)
public interface AdminMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "passwordHash", ignore = true)
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "avatarUrl", ignore = true)
    @Mapping(target = "lastLoginAt", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    AdminUser toEntity(CreateAdminRequest request);

    AdminResponse toResponse(AdminUser admin);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "email", ignore = true)
    @Mapping(target = "passwordHash", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "lastLoginAt", ignore = true)
    void updateEntity(UpdateAdminRequest request,
                      @MappingTarget AdminUser admin);
}