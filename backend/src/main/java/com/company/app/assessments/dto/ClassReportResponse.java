package com.company.app.assessments.dto;

import com.company.app.assessments.entity.AssessmentType;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record ClassReportResponse(
    Long classId,
    String section,
    String subject,
    BigDecimal passingThreshold,
    BigDecimal overallAverage,
    int totalAssessments,
    int totalStudents,
    TypeBreakdown formative,
    TypeBreakdown summative,
    List<AssessmentSummary> assessments,
    List<StudentSummary> students) {

  public record TypeBreakdown(
      int assessmentCount,
      int scoredEntries,
      BigDecimal averageScore,
      BigDecimal passingRate) {}

  public record AssessmentSummary(
      Long assessmentId,
      String title,
      AssessmentType assessmentType,
      Instant createdAt,
      int totalStudents,
      int scoredCount,
      BigDecimal minScore,
      BigDecimal maxScore,
      BigDecimal meanScore,
      BigDecimal medianScore) {}

  public record StudentSummary(
      Long studentId,
      String studentName,
      BigDecimal formativeAverage,
      BigDecimal summativeAverage,
      BigDecimal overallAverage,
      int scoredCount,
      Boolean passing) {}
}
