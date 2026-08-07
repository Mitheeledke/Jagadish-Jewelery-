package com.jagadishjewellers.backend.service.impl;

import java.time.LocalDateTime;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.jagadishjewellers.backend.dto.ActivityLogCommand;
import com.jagadishjewellers.backend.dto.request.LoginRequest;
import com.jagadishjewellers.backend.dto.request.RefreshTokenRequest;
import com.jagadishjewellers.backend.dto.response.AdminResponse;
import com.jagadishjewellers.backend.dto.response.LoginResponse;
import com.jagadishjewellers.backend.entity.AdminUser;
import com.jagadishjewellers.backend.entity.RefreshToken;
import com.jagadishjewellers.backend.enums.ActivityAction;
import com.jagadishjewellers.backend.enums.EntityType;
import com.jagadishjewellers.backend.repository.AdminRepository;
import com.jagadishjewellers.backend.repository.RefreshTokenRepository;
import com.jagadishjewellers.backend.security.JwtService;
import com.jagadishjewellers.backend.service.interfaces.ActivityLogService;
import com.jagadishjewellers.backend.service.interfaces.AuthService;

import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final AdminRepository adminRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final ActivityLogService activityLogService;

    @Override
    @Transactional
    public LoginResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        AdminUser admin = adminRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new UsernameNotFoundException("Admin not found"));

        String accessToken = jwtService.generateAccessToken(admin);

        String refreshToken = jwtService.generateRefreshToken(admin);

        refreshTokenRepository.deleteByAdminUserId(admin.getId());

        RefreshToken token = RefreshToken.builder()
                .token(refreshToken)
                .adminUser(admin)
                .expiresAt(
                        LocalDateTime.now().plusDays(7)
                )
                .build();

        refreshTokenRepository.save(token);

        admin.setLastLoginAt(LocalDateTime.now());

        adminRepository.save(admin);
        activityLogService.log(
        ActivityLogCommand.builder()
                .performedById(admin.getId())
                .performedByName(admin.getName())
                .action(ActivityAction.LOGIN)
                .entityType(EntityType.AUTH)
                .targetEntityId(admin.getId())
                .title("Administrator Login")
                .description(
                        "Administrator " + admin.getEmail() + " logged in."
                )
                .build()
        );

        return LoginResponse.builder()

                .user(toResponse(admin))

                .accessToken(accessToken)

                .refreshToken(refreshToken)

                .build();
    }

    @Override
    @Transactional
    public LoginResponse refreshToken(RefreshTokenRequest request) {
        String requestRefreshToken = request.getRefreshToken();

        RefreshToken databaseToken = refreshTokenRepository.findByToken(requestRefreshToken)
                .orElseThrow(() -> new BadCredentialsException("Refresh token is not found in DB"));
        AdminUser admin = databaseToken.getAdminUser();

        if (!jwtService.isTokenValid(requestRefreshToken, admin) || databaseToken.getExpiresAt().isBefore(LocalDateTime.now())) {
            refreshTokenRepository.delete(databaseToken);
            throw new BadCredentialsException("Refresh token has expired or is invalid. Please sign in again.");
        }
        String newAccessToken = jwtService.generateAccessToken(admin);

        activityLogService.log(
        ActivityLogCommand.builder()
                .performedById(admin.getId())
                .performedByName(admin.getName())
                .action(ActivityAction.REFRESH_TOKEN)
                .entityType(EntityType.AUTH)
                .targetEntityId(admin.getId())
                .title("Access Token Refreshed")
                .description(
                        "Access token refreshed for " + admin.getEmail()
                )
                .build()
        );

        return LoginResponse.builder()
                .user(toResponse(admin))
                .accessToken(newAccessToken)
                .refreshToken(requestRefreshToken) // Reuse the valid refresh token (or rotate if preferred)
                .build();
    }


    @Override
    public void logout(String refreshToken) { 
        RefreshToken token = refreshTokenRepository.findByToken(refreshToken)
        .orElse(null);

        if (token != null) {

                AdminUser admin = token.getAdminUser();

                refreshTokenRepository.delete(token);

                activityLogService.log(
                        ActivityLogCommand.builder()
                                .performedById(admin.getId())
                                .performedByName(admin.getName())
                                .action(ActivityAction.LOGOUT)
                                .entityType(EntityType.AUTH)
                                .targetEntityId(admin.getId())
                                .title("Administrator Logout")
                                .description(
                                        "Administrator " + admin.getEmail() + " logged out."
                                )
                                .build()
                );
        }
    }
    // Implementation of authentication service methods

    private AdminResponse toResponse(AdminUser admin){
        return AdminResponse.builder()
                .id(admin.getId())
                .name(admin.getName())
                .email(admin.getEmail())
                .role(admin.getRole())
                .status(admin.getStatus())
                .avatarUrl(admin.getAvatarUrl())
                .lastLoginAt(admin.getLastLoginAt())
                .build();

    }
}
