package com.jagadishjewellers.backend.mapper;

import com.jagadishjewellers.backend.dto.response.AdminResponse;
import com.jagadishjewellers.backend.entity.AdminUser;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AdminMapper {

    AdminResponse toResponse(AdminUser admin);

}