package com.example.backend.dto;

import jakarta.validation.constraints.NotBlank;

public record AssessmentRequest(@NotBlank String title, String description, java.time.LocalDateTime dueDate) {
}
