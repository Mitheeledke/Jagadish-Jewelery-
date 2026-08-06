package com.jagadishjewellers.backend.service.impl;

import com.jagadishjewellers.backend.dto.request.CreateAdminRequest;
import com.jagadishjewellers.backend.dto.request.UpdateAdminRequest;
import com.jagadishjewellers.backend.dto.response.AdminResponse;
import com.jagadishjewellers.backend.entity.AdminUser;
import com.jagadishjewellers.backend.enums.AdminStatus;
import com.jagadishjewellers.backend.exception.DuplicateResourceException;
import com.jagadishjewellers.backend.exception.ResourceNotFoundException;
import com.jagadishjewellers.backend.mapper.AdminMapper;
import com.jagadishjewellers.backend.repository.AdminRepository;
import com.jagadishjewellers.backend.service.interfaces.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional
public class AdminServiceImpl implements AdminService {

    private final AdminRepository adminRepository;
    private final AdminMapper adminMapper;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional(readOnly = true)
    public List<AdminResponse> getAllAdmins() {

        return adminRepository.findAll()
                .stream()
                .filter(admin -> admin.getStatus() != AdminStatus.DELETED)
                .map(adminMapper::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public AdminResponse getAdminById(UUID id) {

        AdminUser admin = getActiveAdmin(id);

        return adminMapper.toResponse(admin);
    }

    @Override
    public AdminResponse createAdmin(CreateAdminRequest request) {

        if (adminRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException(
                    "Admin already exists with email: " + request.getEmail()
            );
        }

        AdminUser admin = adminMapper.toEntity(request);

        admin.setPasswordHash(
                passwordEncoder.encode(request.getPassword())
        );

        admin.setStatus(AdminStatus.ACTIVE);

        admin = adminRepository.save(admin);

        return adminMapper.toResponse(admin);
    }

    @Override
    public AdminResponse updateAdmin(
            UUID id,
            UpdateAdminRequest request
    ) {

        AdminUser admin = getActiveAdmin(id);

        adminMapper.updateEntity(request, admin);

        admin = adminRepository.save(admin);

        return adminMapper.toResponse(admin);
    }   

    @Override
    public void deleteAdmin(UUID id) {

        AdminUser admin = getActiveAdmin(id);

        admin.setStatus(AdminStatus.DELETED);

        adminRepository.save(admin);
    }

    private AdminUser getActiveAdmin(UUID id) {

        return adminRepository.findByIdAndStatusNot(id, AdminStatus.DELETED)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Admin not found with id: " + id
                        )
                );
    }
}