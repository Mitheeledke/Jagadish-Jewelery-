package com.jagadishjewellers.backend.dto.response;

import com.jagadishjewellers.backend.enums.ActivityAction;
import com.jagadishjewellers.backend.enums.EntityType;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
public class ActivityLogResponse {

    private UUID id;

    private UUID performedById;

    private String performedByName;

    private ActivityAction action;

    private EntityType entityType;

    private UUID targetEntityId;

    private String title;   

    private String description;

    private String ipAddress;

    private LocalDateTime createdAt;
}