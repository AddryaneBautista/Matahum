package com.company.app.assessments.dto;

import com.company.app.assessments.entity.AssessmentFileType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AssessmentFileRequest(
    @NotBlank @Size(max = 255) String title,
    @NotBlank @Size(max = 500) String filePath,
    AssessmentFileType fileType) {}
