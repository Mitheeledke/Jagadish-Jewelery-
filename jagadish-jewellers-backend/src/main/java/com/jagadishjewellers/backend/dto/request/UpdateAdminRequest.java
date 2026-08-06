package com.jagadishjewellers.backend.dto.request;

import com.jagadishjewellers.backend.enums.AdminStatus;
import com.jagadishjewellers.backend.enums.Role;

import jakarta.validation.constraints.Size;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateAdminRequest {

    @Size(max = 150)
    private String name;


    private Role role;

    private AdminStatus status;

    @Size(max = 500)
    private String avatarUrl;
}