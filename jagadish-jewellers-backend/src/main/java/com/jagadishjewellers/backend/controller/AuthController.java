package com.jagadishjewellers.backend.controller;

import com.jagadishjewellers.backend.dto.request.LoginRequest;
import com.jagadishjewellers.backend.dto.request.RefreshTokenRequest;
import com.jagadishjewellers.backend.dto.response.ApiResponse;
import com.jagadishjewellers.backend.dto.response.LoginResponse;
import com.jagadishjewellers.backend.service.interfaces.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(
            @Valid @RequestBody LoginRequest request){

        return ResponseEntity.ok(

                ApiResponse.<LoginResponse>builder()
                        .success(true)
                        .message("Login successful")
                        .data(authService.login(request))
                        .build()
        );
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<LoginResponse>> refresh(

            @Valid @RequestBody RefreshTokenRequest request){

        return ResponseEntity.ok(

                ApiResponse.<LoginResponse>builder()
                        .success(true)
                        .message("Token refreshed")
                        .data(authService.refreshToken(request))
                        .build()
        );
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<String>> logout(

            @Valid @RequestBody RefreshTokenRequest request){

        authService.logout(request.getRefreshToken());

        return ResponseEntity.ok(

                ApiResponse.<String>builder()
                        .success(true)
                        .message("Logged out successfully")
                        .data(null)
                        .build()
        );
    }

}