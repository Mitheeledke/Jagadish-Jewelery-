package com.jagadishjewellers.backend.dto;

import com.jagadishjewellers.backend.enums.ActivityAction;
import com.jagadishjewellers.backend.enums.EntityType;
import lombok.Builder;
import lombok.Getter;

import java.util.UUID;

@Getter
@Builder
public class ActivityLogCommand {

    private UUID performedById;

    private String performedByName;

    private String title;

    private ActivityAction action;

    private UUID targetEntityId;

    private EntityType entityType;

    private String description;

    private String ipAddress;
}