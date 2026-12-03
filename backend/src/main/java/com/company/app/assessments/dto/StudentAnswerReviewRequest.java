package com.company.app.assessments.dto;

import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record StudentAnswerReviewRequest(
    @Size(max = 65535) String teacherFeedback,
    @Digits(integer = 6, fraction = 2) BigDecimal finalScore) {}
