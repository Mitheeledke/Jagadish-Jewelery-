package com.jagadishjewellers.backend.service.interfaces;

import com.jagadishjewellers.backend.dto.request.LoginRequest;
import com.jagadishjewellers.backend.dto.request.RefreshTokenRequest;
import com.jagadishjewellers.backend.dto.response.LoginResponse;

public interface AuthService {

    LoginResponse login(LoginRequest request);

    LoginResponse refreshToken(RefreshTokenRequest request);

    void logout(String refreshToken);
}