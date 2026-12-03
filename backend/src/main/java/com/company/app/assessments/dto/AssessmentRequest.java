package com.company.app.assessments.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AssessmentRequest(
    @NotBlank @Size(max = 255) String title, @Size(max = 65535) String description) {}
