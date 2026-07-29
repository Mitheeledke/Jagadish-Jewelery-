package com.jagadishjewellers.backend.controller;

import com.jagadishjewellers.backend.dto.request.LoginRequest;
import com.jagadishjewellers.backend.dto.request.RefreshTokenRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(Map.of(
                "message", "Login endpoint is ready",
                "email", request.getEmail()
        ));
    }

    @PostMapping("/refresh")
    public ResponseEntity<Map<String, Object>> refresh(@Valid @RequestBody RefreshTokenRequest request) {
        return ResponseEntity.ok(Map.of(
                "message", "Refresh endpoint is ready",
                "refreshToken", request.getRefreshToken()
        ));
    }
}
