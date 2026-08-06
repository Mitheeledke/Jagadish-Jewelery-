package com.jagadishjewellers.backend.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.SQLRestriction;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@Entity
@NoArgsConstructor
@Table(
        name = "pricing_configs",
        indexes = {
                @Index(name = "idx_pricing_config_deleted", columnList = "is_deleted")
        }
)
@SQLRestriction("is_deleted = false")
public class PricingConfig extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @DecimalMin(value = "0.00", message = "Default making charge percentage cannot be negative.")
    @DecimalMax(value = "100.00", message = "Default making charge percentage cannot exceed 100.")
    @Column(
            name = "default_making_charge_percent",
            nullable = false,
            precision = 5,
            scale = 2
    )
    private BigDecimal defaultMakingChargePercent = BigDecimal.ZERO; // Added primitive/instance safe fallback

    @DecimalMin(value = "0.00", message = "GST percentage cannot be negative.")
    @DecimalMax(value = "100.00", message = "GST percentage cannot exceed 100.")
    @Column(
            name = "gst_percent",
            nullable = false,
            precision = 5,
            scale = 2
    )
    private BigDecimal gstPercent = BigDecimal.ZERO; // Added primitive/instance safe fallback

    @NotBlank(message = "Currency is required.")
    @Column(
            nullable = false,
            length = 10
    )
    private String currency = "INR"; // Set a secure industrial fallback default

    private String createdBy;
    private String updatedBy;

    @Column(
            name = "is_deleted",
            nullable = false
    )
    private boolean deleted = false;

    @OneToMany(
            mappedBy = "pricingConfig",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            fetch = FetchType.LAZY
    )
    private List<PricingRate> rates = new ArrayList<>();

    /**
     * Defensive helper method to maintain bidirectional synchronization.
     * Prevents caching and memory bugs during production batch operations.
     */
    public void addRate(PricingRate rate) {
        if (rate != null) {
            this.rates.add(rate);
            rate.setPricingConfig(this);
        }
    }
    /**
     * Defensive helper method to safely decouple relations.
     */
    public void removeRate(PricingRate rate) {
        if (rate != null) {
            this.rates.remove(rate);
            rate.setPricingConfig(null);
        }
    }
}
