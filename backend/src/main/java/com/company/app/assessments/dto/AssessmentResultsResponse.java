package com.company.app.assessments.dto;

import com.company.app.assessments.entity.AssessmentType;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record AssessmentResultsResponse(
    Long assessmentId,
    String title,
    AssessmentType assessmentType,
    Instant createdAt,
    BigDecimal passingThreshold,
    int totalStudents,
    int scoredCount,
    BigDecimal averageScore,
    BigDecimal highestScore,
    BigDecimal lowestScore,
    BigDecimal medianScore,
    List<StudentScoreRow> studentScores) {

  public record StudentScoreRow(
      Long studentId,
      String studentName,
      Long answerId,
      String status,
      BigDecimal score,
      Boolean passing) {}
}
