package com.company.app.assessments.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record StudentAnswerReviewRequest(
    @Size(max = 65535) String teacherFeedback,
    @Digits(integer = 6, fraction = 2)
        @DecimalMin(value = "0.00", message = "Score must be at least 0")
        @DecimalMax(value = "100.00", message = "Score must be at most 100")
        BigDecimal finalScore) {}
