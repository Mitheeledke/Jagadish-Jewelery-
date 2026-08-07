package com.jagadishjewellers.backend.service.interfaces;

import com.jagadishjewellers.backend.dto.ActivityLogCommand;
import com.jagadishjewellers.backend.dto.request.ActivityLogFilterRequest;
import com.jagadishjewellers.backend.dto.response.ActivityLogResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;


public interface ActivityLogService {

    void log(ActivityLogCommand command);

    Page<ActivityLogResponse> getActivityLogs(
            ActivityLogFilterRequest filter,
            Pageable pageable
    );
}