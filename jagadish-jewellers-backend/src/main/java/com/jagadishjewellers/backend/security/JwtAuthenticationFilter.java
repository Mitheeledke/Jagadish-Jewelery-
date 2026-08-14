package com.jagadishjewellers.backend.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.jagadishjewellers.backend.entity.AdminUser;
import com.jagadishjewellers.backend.repository.AdminRepository;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final AdminRepository adminRepository;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        final String authHeader = request.getHeader("Authorization");
        final String jwt;
        final String userEmail;

        // 1. Check for missing or malformed Authorization header
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        // 2. Extract Token (Leaves out "Bearer " prefix)
        jwt = authHeader.substring(7);

        try {
            // 3. Extract Email from JWT token string
            userEmail = jwtService.extractUsername(jwt);

            // 4. Proceed if email is extracted and user context is not already authenticated
            if (userEmail != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                
                // Fetch complete user record
                AdminUser adminUser = adminRepository.findByEmail(userEmail)
                    .orElseThrow(() -> new UsernameNotFoundException("User not found"));

                // 5. Verify token status alongside user state
                if (jwtService.isTokenValid(jwt, adminUser)) {
                    UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                            adminUser,
                            null,
                            adminUser.getAuthorities()
                    );

                    authToken.setDetails(
                            new WebAuthenticationDetailsSource().buildDetails(request)
                    );

                    // Set authentication status within Spring Security context wrapper
                    SecurityContextHolder.getContext().setAuthentication(authToken);
                }
            }
        } catch (Exception e) {
            // Log as DEBUG/TRACE so public endpoints don't output ERROR logs when token is expired/invalid
            logger.debug("JWT processing skipped or failed: " + e.getMessage());
        }

        // Always pass control to the next filter block in the system chain execution
        filterChain.doFilter(request, response);
    }
}