package com.jagadishjewellers.backend.entity;

import com.jagadishjewellers.backend.enums.ActivityAction;
import com.jagadishjewellers.backend.enums.EntityType;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.util.UUID;

@Getter
@Setter
@Entity
@NoArgsConstructor
@Table(
    name = "activity_logs",
    indexes = {
        // FIXED: Changed admin_id to performed_by_id
        @Index(name = "idx_activity_performed_by", columnList = "performed_by_id"), 
        @Index(name = "idx_activity_action", columnList = "action"),
        @Index(name = "idx_activity_entity", columnList = "entity_type"),
        // FIXED: Changed entity_id to target_entity_id
        @Index(name = "idx_activity_target_entity", columnList = "target_entity_id"),
        // NOTE: Ensure "created_at" is the exact @Column(name = ...) defined inside BaseEntity
        @Index(name = "idx_activity_created_at", columnList = "created_at") 
    }
)
public class ActivityLog extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @NotNull(message = "Performed by id is required.")
    @Column(name = "performed_by_id", nullable = false)
    private UUID performedById;

    @NotBlank(message = "Performed by name is required.")
    @Column(name = "performed_by_name", nullable = false, length = 150)
    private String performedByName;

    @NotNull(message = "Activity action is required.")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private ActivityAction action;

    @NotNull(message = "Entity type is required.")
    @Enumerated(EnumType.STRING)
    @Column(name = "entity_type", nullable = false, length = 50)
    private EntityType entityType;

    @NotNull(message = "Target entity id is required.")
    @Column(name = "target_entity_id", nullable = false)
    private UUID targetEntityId;

    @NotBlank(message = "Title is required.")
    @Column(nullable = false, length = 150)
    private String title;

    @NotBlank(message = "Description is required.")
    @Column(nullable = false, length = 500)
    private String description;

    @Column(name = "ip_address", length = 45)
    private String ipAddress;
}
