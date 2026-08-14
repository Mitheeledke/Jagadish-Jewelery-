package com.jagadishjewellers.backend.service.impl;

import com.jagadishjewellers.backend.dto.ActivityLogCommand;
import com.jagadishjewellers.backend.dto.request.CreateAdminRequest;
import com.jagadishjewellers.backend.dto.request.UpdateAdminRequest;
import com.jagadishjewellers.backend.dto.response.AdminResponse;
import com.jagadishjewellers.backend.entity.AdminUser;
import com.jagadishjewellers.backend.enums.ActivityAction;
import com.jagadishjewellers.backend.enums.AdminStatus;
import com.jagadishjewellers.backend.enums.EntityType;
import com.jagadishjewellers.backend.exception.DuplicateResourceException;
import com.jagadishjewellers.backend.exception.ResourceNotFoundException;
import com.jagadishjewellers.backend.mapper.AdminMapper;
import com.jagadishjewellers.backend.repository.AdminRepository;
import com.jagadishjewellers.backend.service.interfaces.ActivityLogService;
import com.jagadishjewellers.backend.service.interfaces.AdminService;
import com.jagadishjewellers.backend.util.SecurityUtils;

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
    private final ActivityLogService activityLogService;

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

        try{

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
        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
        ActivityLogCommand.builder()
                .performedById(currentAdmin.getId())
                .performedByName(currentAdmin.getName())
                .action(ActivityAction.CREATE_ADMIN)
                .entityType(EntityType.ADMIN)
                .title("Administrator Created")
                .targetEntityId(admin.getId())
                .description("Created administrator: " + admin.getEmail())
                .build()
);

        return adminMapper.toResponse(admin);
        }catch(Exception e){
                System.err.println("=== ACTUAL ROOT CAUSE START ===");
                e.printStackTrace();
                System.err.println("=== ACTUAL ROOT CAUSE END ===");
                throw e;
        }
    }

    @Override
    public AdminResponse updateAdmin( UUID id, UpdateAdminRequest request) {

        AdminUser admin = getActiveAdmin(id);

        adminMapper.updateEntity(request, admin);

        admin = adminRepository.save(admin);

        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
                ActivityLogCommand.builder()
                        .performedById(currentAdmin.getId())
                        .performedByName(currentAdmin.getName())
                        .action(ActivityAction.UPDATE_ADMIN)
                        .entityType(EntityType.ADMIN)
                        .targetEntityId(admin.getId())
                        .title("Administrator Updated")
                        .description(
                                "Updated administrator: "
                                        + admin.getEmail()
                        )
                        .build()
        );

        return adminMapper.toResponse(admin);
    }   

    @Override
    public void deleteAdmin(UUID id) {

        AdminUser admin = getActiveAdmin(id);

        admin.setStatus(AdminStatus.DELETED);

        adminRepository.save(admin);
        
        AdminUser currentAdmin = SecurityUtils.getCurrentAdmin();

        activityLogService.log(
                ActivityLogCommand.builder()
                        .performedById(currentAdmin.getId())
                        .performedByName(currentAdmin.getName())
                        .action(ActivityAction.DELETE_ADMIN)
                        .entityType(EntityType.ADMIN)
                        .targetEntityId(admin.getId())
                        .title("Administrator Deleted")
                        .description(
                                "Deleted administrator: "
                                        + admin.getEmail()
                        )
                        .build()
        );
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