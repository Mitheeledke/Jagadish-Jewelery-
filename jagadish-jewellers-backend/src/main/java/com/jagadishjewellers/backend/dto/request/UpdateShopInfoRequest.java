package com.jagadishjewellers.backend.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
public class UpdateShopInfoRequest {

    @NotBlank(message = "Shop name is required.")
    private String name;

    private String tagline;

    @NotBlank(message = "Address is required.")
    private String address;

    @NotBlank(message = "Phone number is required.")
    private String phone;

    private String altPhone;

    @Email(message = "Invalid email address.")
    @NotBlank(message = "Email is required.")
    private String email;

    private String whatsapp;

    @NotBlank(message = "Working hours are required.")
    private String workingHours;

    private String googleMapsEmbedUrl;

    private List<String> showroomFeatures;

    private String instagramUrl;

    private String facebookUrl;

    @Min(value = 1800, message = "Created year is invalid.")
    private Integer createdYear;
}