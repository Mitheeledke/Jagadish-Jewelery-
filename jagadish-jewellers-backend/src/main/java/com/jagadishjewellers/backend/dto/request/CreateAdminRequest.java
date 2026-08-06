package com.jagadishjewellers.backend.dto.request;

import com.jagadishjewellers.backend.enums.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateAdminRequest{

    @NotBlank(message="name is required")
    private String name;

    @Email
    @NotBlank(message="email is required")
    private String email;

    @NotBlank(message="password is required")
    private String password;

    @NotNull(message="role is required")
    private Role role;
}