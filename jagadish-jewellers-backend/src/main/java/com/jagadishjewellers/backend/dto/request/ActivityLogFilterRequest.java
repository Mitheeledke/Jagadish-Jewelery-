package com.jagadishjewellers.backend.dto.request;

import com.jagadishjewellers.backend.enums.ActivityAction;
import com.jagadishjewellers.backend.enums.EntityType;
import lombok.Getter;
import lombok.Setter;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;
import java.util.UUID;

@Getter
@Setter
public class ActivityLogFilterRequest {

    private UUID performedById;

    private ActivityAction action;

    private EntityType entityType;

    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate from;

    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate to;
}