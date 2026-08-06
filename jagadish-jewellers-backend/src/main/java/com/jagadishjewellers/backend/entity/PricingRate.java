package com.jagadishjewellers.backend.entity;

import com.jagadishjewellers.backend.enums.MetalType;
import com.jagadishjewellers.backend.enums.Purity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.SQLRestriction;
import java.math.BigDecimal;
import java.util.UUID;

@Getter
@Setter
@Entity
@NoArgsConstructor
@Table(
        name = "pricing_rates",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_pricing_rate",
                        columnNames = {
                                "pricing_config_id",
                                "metal_type",
                                "purity"
                        }
                )
        },
        indexes = {
                @Index(name = "idx_pricing_rate_config", columnList = "pricing_config_id"),
                @Index(name = "idx_pricing_rate_deleted", columnList = "is_deleted")
        }
)
@SQLRestriction("is_deleted = false")
public class PricingRate extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "pricing_config_id",
            nullable = false
    )
    private PricingConfig pricingConfig;

    @NotNull(message = "Metal type is required.")
    @Enumerated(EnumType.STRING)
    @Column(
            name = "metal_type",
            nullable = false,
            length = 30
    )
    private MetalType metalType;

    @NotNull(message = "Purity is required.")
    @Enumerated(EnumType.STRING)
    @Column(
            nullable = false,
            length = 30
    )
    private Purity purity;

    @DecimalMin(value = "0.01", message = "Rate per gram must be greater than zero.")
    @Column(
            name = "rate_per_gram",
            nullable = false,
            precision = 12,
            scale = 2
    )
    private BigDecimal ratePerGram;

    @NotNull(message = "Currency is required.")
    @Column(
            nullable = false,
            length = 10
    )
    private String currency;

    @Column(
            name = "updated_by",
            length = 255
    )
    private String updatedBy;

    private String CreatedBy;

    @Column(
            name = "is_deleted",
            nullable = false
    )
    private boolean deleted = false;
}