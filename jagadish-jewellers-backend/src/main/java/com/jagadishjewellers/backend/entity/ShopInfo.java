package com.jagadishjewellers.backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Index;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@Entity
@NoArgsConstructor
@Table(
        name = "shop_info",
        indexes = {
                @Index(name = "idx_shop_info_deleted", columnList = "is_deleted")
        }
)
@SQLDelete(sql = "UPDATE shop_info SET is_deleted = true WHERE id = ?")
@SQLRestriction("is_deleted = false")
public class ShopInfo extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @NotBlank(message = "Shop name is required.")
    @Column(nullable = false, length = 255)
    private String name;

    @Column(length = 255)
    private String tagline;

    @NotBlank(message = "Address is required.")
    @Column(nullable = false, columnDefinition = "TEXT")
    private String address;

    @NotBlank(message = "Phone number is required.")
    @Column(nullable = false, length = 20)
    private String phone;

    @Column(name = "alt_phone", length = 20)
    private String altPhone;

    @Email(message = "Invalid email address.")
    @NotBlank(message = "Email is required.")
    @Column(nullable = false, length = 255)
    private String email;

    @Column(length = 20)
    private String whatsapp;

    @NotBlank(message = "Working hours are required.")
    @Column(name = "working_hours", nullable = false, length = 255)
    private String workingHours;

    @Column(name = "google_maps_embed_url", columnDefinition = "TEXT")
    private String googleMapsEmbedUrl;

    @ElementCollection(fetch = FetchType.LAZY)
    @CollectionTable(
            name = "shop_showroom_features",
            joinColumns = @JoinColumn(name = "shop_info_id")
    )
    @Column(name = "feature", nullable = false)
    private List<String> showroomFeatures = new ArrayList<>();

    @Column(name = "instagram_url", columnDefinition = "TEXT")
    private String instagramUrl;

    @Column(name = "facebook_url", columnDefinition = "TEXT")
    private String facebookUrl;

    @Min(value = 1800, message = "Created year is invalid.")
    @Column(name = "created_year", nullable = false)
    private Integer createdYear;

    @Column(name = "created_by", length = 255)
    private String createdBy;

    @Column(name = "updated_by", length = 255)
    private String updatedBy;

    @Column(name = "is_deleted", nullable = false)
    private boolean deleted = false;
}