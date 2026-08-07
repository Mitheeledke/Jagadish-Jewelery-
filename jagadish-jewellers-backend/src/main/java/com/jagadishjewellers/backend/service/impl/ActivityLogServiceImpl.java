package com.jagadishjewellers.backend.service.impl;

import com.jagadishjewellers.backend.dto.ActivityLogCommand;
import com.jagadishjewellers.backend.dto.request.ActivityLogFilterRequest;
import com.jagadishjewellers.backend.dto.response.ActivityLogResponse;
import com.jagadishjewellers.backend.entity.ActivityLog;
import com.jagadishjewellers.backend.mapper.ActivityLogMapper;
import com.jagadishjewellers.backend.repository.ActivityLogRepository;
import com.jagadishjewellers.backend.service.interfaces.ActivityLogService;
import com.jagadishjewellers.backend.specification.ActivityLogSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;


@Service
@RequiredArgsConstructor
@Transactional
public class ActivityLogServiceImpl implements ActivityLogService {

    private final ActivityLogRepository activityLogRepository;
    private final ActivityLogMapper activityLogMapper;

    @Override
    public void log(ActivityLogCommand command) {

        ActivityLog activityLog = new ActivityLog();

        activityLog.setPerformedById(command.getPerformedById());
        activityLog.setPerformedByName(command.getPerformedByName());
        activityLog.setAction(command.getAction());
        activityLog.setEntityType(command.getEntityType());
        activityLog.setTargetEntityId(command.getTargetEntityId());
        activityLog.setTitle(command.getTitle());
        activityLog.setDescription(command.getDescription());
        activityLog.setIpAddress(command.getIpAddress());

        activityLogRepository.save(activityLog);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ActivityLogResponse> getActivityLogs(
            ActivityLogFilterRequest filter,
            Pageable pageable
    ) {

        return activityLogRepository.findAll(
                        ActivityLogSpecification.filter(filter),
                        pageable
                )
                .map(activityLogMapper::toResponse);
    }
}