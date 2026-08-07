package com.jagadishjewellers.backend.controller;

import com.jagadishjewellers.backend.dto.request.ActivityLogFilterRequest;
import com.jagadishjewellers.backend.dto.response.ActivityLogResponse;
import com.jagadishjewellers.backend.dto.response.ApiResponse;
import com.jagadishjewellers.backend.service.interfaces.ActivityLogService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/activity-logs")
@RequiredArgsConstructor
public class ActivityLogController {

    private final ActivityLogService activityLogService;

    @GetMapping
    public ApiResponse<Page<ActivityLogResponse>> getActivityLogs(
            @Valid
            @ParameterObject
            @ModelAttribute ActivityLogFilterRequest filter,
            @ParameterObject Pageable pageable
    ) {

        return ApiResponse.<Page<ActivityLogResponse>>builder()
                .success(true)
                .message("Activity logs fetched successfully.")
                .data(
                        activityLogService.getActivityLogs(
                                filter,
                                pageable
                        )
                )
                .build();
    }
}