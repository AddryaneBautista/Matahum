package com.company.app.assessments.dto;

import com.company.app.assessments.entity.AssessmentType;
import jakarta.validation.constraints.NotNull;

public record AssessmentTypeUpdateRequest(@NotNull AssessmentType assessmentType) {}
