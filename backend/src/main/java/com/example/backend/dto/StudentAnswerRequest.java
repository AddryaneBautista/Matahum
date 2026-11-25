package com.example.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record StudentAnswerRequest(
    @NotNull Long studentId, @NotBlank @Size(max = 500) String filePath) {}
