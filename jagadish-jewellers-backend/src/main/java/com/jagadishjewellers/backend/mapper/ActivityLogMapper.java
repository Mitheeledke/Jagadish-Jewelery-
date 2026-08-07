package com.jagadishjewellers.backend.mapper;

import com.jagadishjewellers.backend.config.MapperConfiguration;
import com.jagadishjewellers.backend.dto.response.ActivityLogResponse;
import com.jagadishjewellers.backend.entity.ActivityLog;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(config = MapperConfiguration.class)
public interface ActivityLogMapper {

    ActivityLogResponse toResponse(ActivityLog activityLog);

    List<ActivityLogResponse> toResponseList(List<ActivityLog> activityLogs);
}