package com.jagadishjewellers.backend.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
public class ShopInfoResponse {

    private UUID id;

    private String name;

    private String tagline;

    private String address;

    private String phone;

    private String altPhone;

    private String email;

    private String whatsapp;

    private String workingHours;

    private String googleMapsEmbedUrl;

    private List<String> showroomFeatures;

    private String instagramUrl;

    private String facebookUrl;

    private Integer createdYear;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}