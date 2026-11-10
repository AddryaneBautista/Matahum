package com.example.backend.dto;

import jakarta.validation.constraints.NotBlank;

public record MaterialRequest(@NotBlank String title, String description, String fileUrl) {
}
