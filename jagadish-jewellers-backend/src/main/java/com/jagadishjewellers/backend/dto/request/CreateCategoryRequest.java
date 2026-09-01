package com.jagadishjewellers.backend.dto.request;


import org.springframework.web.multipart.MultipartFile;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.*;



@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateCategoryRequest {

    @NotBlank(message = "Category name is required")
    @Size(max = 100, message = "Category name must not exceed 100 characters")
    private String name;

    @Size(max = 500, message = "Description must not exceed 500 characters")
    private String description;

    private MultipartFile image;

    @NotNull(message = "Display order is required")
    @Min(value = 0, message = "Display order is invalid")
    @Max(value = 9999, message = "Display order is invalid")
    private Integer displayOrder;

    @NotNull(message = "Active status is required")
    private Boolean active;
}