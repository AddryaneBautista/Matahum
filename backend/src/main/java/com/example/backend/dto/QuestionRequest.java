package com.example.backend.dto;

import com.example.backend.entity.QuestionType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.util.List;

public record QuestionRequest(
        @NotBlank String text,
        @NotNull QuestionType type,
        List<String> options,            // needed for MULTIPLE_CHOICE only
        @NotBlank String correctAnswer,
        @Positive Integer points) {      // defaults to 1 when omitted
}
