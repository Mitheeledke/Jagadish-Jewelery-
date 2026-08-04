package com.jagadishjewellers.backend.entity;

import com.jagadishjewellers.backend.enums.MakingChargeType;
import com.jagadishjewellers.backend.enums.MetalType;
import com.jagadishjewellers.backend.enums.Purity;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.SQLRestriction;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(
        name = "products",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_product_code",
                        columnNames = "code"
                )
        },
        indexes = {
                @Index(
                        name = "idx_product_code",
                        columnList = "code"
                ),
                @Index(
                        name = "idx_product_title",
                        columnList = "title"
                ),
                @Index(
                        name = "idx_product_category",
                        columnList = "category_id"
                ),
                @Index(
                        name = "idx_product_featured",
                        columnList = "is_featured"
                ),
                @Index(
                        name = "idx_product_new_arrival",
                        columnList = "is_new_arrival"
                ),
                @Index(
                        name = "idx_product_in_stock",
                        columnList = "in_stock"
                ),
                @Index(
                        name = "idx_product_deleted",
                        columnList = "deleted"
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SQLDelete(sql = "UPDATE products SET deleted = true WHERE id = ?")
@SQLRestriction("deleted = false")
public class Product extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true, length = 100)
    private String code;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(length = 255)
    private String subtitle;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "category_id",
            nullable = false,
            foreignKey = @ForeignKey(name = "fk_product_category")
    )
    private Category category;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private Purity purity;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private MetalType metal;

    @Column(name = "gross_weight", nullable = false, precision = 10, scale = 2)
    private BigDecimal grossWeight;

    @Column(name = "net_weight", nullable = false, precision = 10, scale = 2)
    private BigDecimal netWeight;

    @Column(name = "gemstone_weight", precision = 10, scale = 2)
    private BigDecimal gemstoneWeight;

    @Column(name = "gemstone_details", length = 500)
    private String gemstoneDetails;

    @Enumerated(EnumType.STRING)
    @Column(name = "making_charge_type", nullable = false, length = 20)
    private MakingChargeType makingChargeType;

    @Column(name = "making_charge_value", nullable = false, precision = 10, scale = 2)
    private BigDecimal makingChargeValue;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "is_featured", nullable = false)
    private Boolean featured = false;

    @Column(name = "is_new_arrival", nullable = false)
    private Boolean newArrival = false;

    @Column(name = "in_stock", nullable = false)
    private Boolean inStock = true;

    @Column(name = "primary_image_index")
    private Integer primaryImageIndex = 0;

    @ElementCollection
    @CollectionTable(
            name = "product_tags",
            joinColumns = @JoinColumn(name = "product_id")
    )
    @Column(name = "tag", nullable = false, length = 100)
    private List<String> tags = new ArrayList<>();

    @OneToMany(
            mappedBy = "product",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            fetch = FetchType.LAZY
    )
    @OrderBy("displayOrder ASC")
    private List<ProductImage> images = new ArrayList<>();

    @Column(nullable = false)
    private Boolean deleted = false;
}