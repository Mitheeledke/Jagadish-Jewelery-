package com.jagadishjewellers.backend.dto.response;

import com.jagadishjewellers.backend.enums.MakingChargeType;
import com.jagadishjewellers.backend.enums.MetalType;
import com.jagadishjewellers.backend.enums.Purity;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProductResponse {

    private UUID id;

    private String code;

    private String title;

    private String subtitle;

    private UUID categoryId;

    private String categoryName;

    private Purity purity;

    private MetalType metal;

    private BigDecimal grossWeight;

    private BigDecimal netWeight;

    private BigDecimal gemstoneWeight;

    private String gemstoneDetails;

    private MakingChargeType makingChargeType;

    private BigDecimal makingChargeValue;

    private String description;

    private Boolean featured;

    private Boolean newArrival;

    private Boolean inStock;

    private Integer primaryImageIndex;

    private List<String> tags;

    private List<String> imageUrls;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;
}