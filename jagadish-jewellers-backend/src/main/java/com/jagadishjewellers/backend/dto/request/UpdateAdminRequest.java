package com.jagadishjewellers.backend.dto.request;

import com.jagadishjewellers.backend.enums.AdminStatus;
import com.jagadishjewellers.backend.enums.Role;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateAdminRequest {

    private String name;

    private Role role;

    private AdminStatus status;

    private String avatarUrl;
}