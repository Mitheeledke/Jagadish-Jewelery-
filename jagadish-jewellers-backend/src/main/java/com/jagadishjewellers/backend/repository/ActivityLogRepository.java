package com.jagadishjewellers.backend.repository;

import com.jagadishjewellers.backend.entity.ActivityLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.UUID;

public interface ActivityLogRepository extends
        JpaRepository<ActivityLog, UUID>,
        JpaSpecificationExecutor<ActivityLog> {
}