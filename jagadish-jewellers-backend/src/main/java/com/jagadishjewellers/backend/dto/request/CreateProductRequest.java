package com.jagadishjewellers.backend.dto.request;

import com.jagadishjewellers.backend.enums.MakingChargeType;
import com.jagadishjewellers.backend.enums.MetalType;
import com.jagadishjewellers.backend.enums.Purity;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CreateProductRequest {

    @NotBlank(message = "Product code is required")
    @Size(max = 100)
    private String code;

    @NotBlank(message = "Title is required")
    @Size(max = 255)
    private String title;

    @Size(max = 255)
    private String subtitle;

    @NotNull(message = "Category is required")
    private UUID categoryId;

    @NotNull(message = "Purity is required")
    private Purity purity;

    @NotNull(message = "Metal type is required")
    private MetalType metal;

    @NotNull(message = "Gross weight is required")
    @DecimalMin(value = "0.0", inclusive = false)
    @Digits(integer = 8, fraction = 2, message = "Gross weight must have at most 8 digits before decimal and 2 digits after decimal")
    private BigDecimal grossWeight;

    @NotNull(message = "Net weight is required")
    @DecimalMin(value = "0.0", inclusive = false)
    @Digits(integer = 8, fraction = 2, message = "Net weight must have at most 8 digits before decimal and 2 digits after decimal")
    private BigDecimal netWeight;

    @DecimalMin(value = "0.0")
    private BigDecimal gemstoneWeight;

    @Size(max = 500)
    private String gemstoneDetails;

    @NotNull(message = "Making charge type is required")
    private MakingChargeType makingChargeType;

    @NotNull(message = "Making charge value is required")
    @DecimalMin(value = "0.0")
    private BigDecimal makingChargeValue;

    private String description;

    private Boolean featured = false;

    private Boolean newArrival = false;

    private Boolean inStock = true;

    @Min(0)
    private Integer primaryImageIndex = 0;

    @Size(max = 20)
    private List<String> tags;

    @Size(max = 10)
    private List<MultipartFile> images;
}