package com.example.backend.dto;

import com.example.backend.entity.AssessmentFileType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AssessmentFileRequest(
    @NotBlank @Size(max = 255) String title,
    @NotBlank @Size(max = 500) String filePath,
    AssessmentFileType fileType) {}
