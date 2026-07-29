package com.jagadishjewellers.backend.dto.response;

import com.jagadishjewellers.backend.enums.AdminStatus;
import com.jagadishjewellers.backend.enums.Role;
import lombok.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AdminResponse {

    private UUID id;

    private String name;

    private String email;

    private Role role;

    private AdminStatus status;

    private String avatarUrl;

    private LocalDateTime lastLoginAt;
}
