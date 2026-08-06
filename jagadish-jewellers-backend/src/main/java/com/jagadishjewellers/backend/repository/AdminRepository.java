package com.jagadishjewellers.backend.repository;

import com.jagadishjewellers.backend.entity.AdminUser;
import com.jagadishjewellers.backend.enums.AdminStatus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AdminRepository extends JpaRepository<AdminUser, UUID> {

    Optional<AdminUser> findByEmail(String email);

    boolean existsByEmail(String email);

    Optional<AdminUser> findByIdAndStatusNot(
        UUID id,
        AdminStatus status
    );
    List<AdminUser> findByStatusNot(
        AdminStatus status
    );
    

}
