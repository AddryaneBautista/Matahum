package com.example.backend.dto;

import jakarta.validation.constraints.NotBlank;

public record ClassroomRequest(@NotBlank String name, String subject, String description) {
}
