package com.jagadishjewellers.backend.util;

import com.jagadishjewellers.backend.entity.AdminUser;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.UUID;

public final class SecurityUtils {

    private SecurityUtils() {
    }

    public static AdminUser getCurrentAdmin() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null
                || !authentication.isAuthenticated()
                || authentication instanceof AnonymousAuthenticationToken) {

            throw new IllegalStateException(
                "No authenticated administrator found."
            );
        }

        Object principal = authentication.getPrincipal();

        if (principal instanceof AdminUser adminUser) {
            return adminUser;
        }

        throw new IllegalStateException(
                "Authenticated principal is not an AdminUser."
        );
    }

    public static UUID getCurrentAdminId() {

        AdminUser admin = getCurrentAdmin();

        return admin != null
                ? admin.getId()
                : null;
    }

    public static String getCurrentAdminName() {

        AdminUser admin = getCurrentAdmin();

        return admin != null
                ? admin.getName()
                : null;
    }
}