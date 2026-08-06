package com.jagadishjewellers.backend.service.interfaces;

import com.jagadishjewellers.backend.dto.request.CreateAdminRequest;
import com.jagadishjewellers.backend.dto.request.UpdateAdminRequest;
import com.jagadishjewellers.backend.dto.response.AdminResponse;

import java.util.List;
import java.util.UUID;

public interface AdminService {

    List<AdminResponse> getAllAdmins();

    AdminResponse getAdminById(UUID id);

    AdminResponse createAdmin(CreateAdminRequest request);

    AdminResponse updateAdmin(UUID id, UpdateAdminRequest request);

    void deleteAdmin(UUID id);

}