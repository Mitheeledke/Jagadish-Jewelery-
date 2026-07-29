package com.jagadishjewellers.backend.entity;

import com.jagadishjewellers.backend.enums.*;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
        name = "admin_users",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = "email")
        }
)
public class AdminUser extends BaseEntity implements UserDetails { // Added implements UserDetails

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(nullable = false, unique = true, length = 255)
    private String email;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private Role role;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private AdminStatus status;

    @Column(name = "avatar_url")
    private String avatarUrl;

    @Column(name = "last_login_at")
    private LocalDateTime lastLoginAt;

    // ==========================================
    // SPRING SECURITY USERDETAILS IMPLEMENTATION
    // ==========================================

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // Maps your Role enum (e.g., ADMIN) to a GrantedAuthority string (e.g., "ROLE_ADMIN")
        return List.of(new SimpleGrantedAuthority("ROLE_" + role.name()));
    }

    @Override
    public String getPassword() {
        return this.passwordHash; // Returns the database password hash
    }

    @Override
    public String getUsername() {
        return this.email; // Sets your email as the principal username string
    }

    @Override
    public boolean isAccountNonExpired() {
        return true; // Set to true unless you implement account expiry logic
    }

    @Override
    public boolean isAccountNonLocked() {
        // Automatically locks the account if status is LOCKED
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true; 
    }

    @Override
    public boolean isEnabled() {
        // Automatically disables the account if status is INACTIVE
        return this.status == AdminStatus.ACTIVE; 
    }
}