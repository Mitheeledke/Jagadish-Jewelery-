package com.jagadishjewellers.backend.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginResponse {

    private AdminResponse user;

    private String accessToken;

    private String refreshToken;
}