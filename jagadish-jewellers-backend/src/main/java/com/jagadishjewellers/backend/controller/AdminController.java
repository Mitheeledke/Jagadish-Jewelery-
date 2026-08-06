package com.jagadishjewellers.backend.controller;

import com.jagadishjewellers.backend.dto.request.CreateAdminRequest;
import com.jagadishjewellers.backend.dto.request.UpdateAdminRequest;
import com.jagadishjewellers.backend.dto.response.AdminResponse;
import com.jagadishjewellers.backend.dto.response.ApiResponse;
import com.jagadishjewellers.backend.service.interfaces.AdminService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/admins")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping
    public ApiResponse<List<AdminResponse>> getAllAdmins() {

        return ApiResponse.<List<AdminResponse>>builder()
                .success(true)
                .message("Admins fetched successfully.")
                .data(adminService.getAllAdmins())
                .build();
    }

    @GetMapping("/{id}")
    public ApiResponse<AdminResponse> getAdminById(
            @PathVariable UUID id
    ) {

        return ApiResponse.<AdminResponse>builder()
                .success(true)
                .message("Admin fetched successfully.")
                .data(adminService.getAdminById(id))
                .build();
    }

    @PostMapping
    public ApiResponse<AdminResponse> createAdmin(
            @Valid @RequestBody CreateAdminRequest request
    ) {

        return ApiResponse.<AdminResponse>builder()
                .success(true)
                .message("Admin created successfully.")
                .data(adminService.createAdmin(request))
                .build();
    }

    @PutMapping("/{id}")
    public ApiResponse<AdminResponse> updateAdmin(
            @PathVariable UUID id,
            @Valid @RequestBody UpdateAdminRequest request
    ) {

        return ApiResponse.<AdminResponse>builder()
                .success(true)
                .message("Admin updated successfully.")
                .data(adminService.updateAdmin(id, request))
                .build();
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteAdmin(
            @PathVariable UUID id
    ) {

        adminService.deleteAdmin(id);

        return ApiResponse.<Void>builder()
                .success(true)
                .message("Admin deleted successfully.")
                .data(null)
                .build();
    }
}