package com.jagadishjewellers.backend.controller;

import com.jagadishjewellers.backend.dto.request.CreateAdminRequest;
import com.jagadishjewellers.backend.dto.request.UpdateAdminRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllAdmins() {
        return ResponseEntity.ok(Map.of("message", "Admin listing endpoint is ready"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getAdminById(@PathVariable Long id) {
        return ResponseEntity.ok(Map.of("message", "Admin detail endpoint is ready", "id", id));
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createAdmin(@Valid @RequestBody CreateAdminRequest request) {
        return ResponseEntity.ok(Map.of(
                "message", "Admin creation endpoint is ready",
                "email", request.getEmail()
        ));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateAdmin(@PathVariable Long id,
                                                           @Valid @RequestBody UpdateAdminRequest request) {
        return ResponseEntity.ok(Map.of(
                "message", "Admin update endpoint is ready",
                "id", id
        ));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteAdmin(@PathVariable Long id) {
        return ResponseEntity.ok(Map.of("message", "Admin deletion endpoint is ready", "id", id));
    }
}
