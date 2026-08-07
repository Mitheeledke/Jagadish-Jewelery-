package com.jagadishjewellers.backend.specification;

import com.jagadishjewellers.backend.dto.request.ActivityLogFilterRequest;
import com.jagadishjewellers.backend.entity.ActivityLog;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDateTime;

public final class ActivityLogSpecification {

    private ActivityLogSpecification() {
    }

    public static Specification<ActivityLog> filter(
            ActivityLogFilterRequest request
    ) {

        return Specification
                .where(hasPerformedBy(request.getPerformedById()))
                .and(hasAction(request.getAction()))
                .and(hasEntity(request.getEntityType()))
                .and(createdBetween(
                        request.getFrom() == null
                                ? null
                                : request.getFrom().atStartOfDay(),
                        request.getTo() == null
                                ? null
                                : request.getTo().atTime(23, 59, 59)
                ));
    }

    private static Specification<ActivityLog> hasPerformedBy(
            java.util.UUID performedById
    ) {

        return (root, query, cb) ->
                performedById == null
                        ? null
                        : cb.equal(root.get("performedById"), performedById);
    }

    private static Specification<ActivityLog> hasAction(
            com.jagadishjewellers.backend.enums.ActivityAction action
    ) {

        return (root, query, cb) ->
                action == null
                        ? null
                        : cb.equal(root.get("action"), action);
    }

    private static Specification<ActivityLog> hasEntity(
            com.jagadishjewellers.backend.enums.EntityType entityType
    ) {

        return (root, query, cb) ->
                entityType == null
                        ? null
                        : cb.equal(root.get("entityType"), entityType);
    }

    private static Specification<ActivityLog> createdBetween(
            LocalDateTime from,
            LocalDateTime to
    ) {

        return (root, query, cb) -> {

            if (from == null && to == null) {
                return null;
            }

            if (from == null) {
                return cb.lessThanOrEqualTo(
                        root.get("createdAt"),
                        to
                );
            }

            if (to == null) {
                return cb.greaterThanOrEqualTo(
                        root.get("createdAt"),
                        from
                );
            }

            return cb.between(
                    root.get("createdAt"),
                    from,
                    to
            );
        };
    }
}