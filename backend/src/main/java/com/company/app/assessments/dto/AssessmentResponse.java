package com.company.app.assessments.dto;

import com.company.app.assessments.entity.Assessment;
import com.company.app.assessments.entity.AssessmentType;
import java.time.Instant;

public record AssessmentResponse(
    Long id,
    Long classId,
    String title,
    String description,
    AssessmentType assessmentType,
    Instant createdAt,
    int fileCount,
    int answerCount) {
  public static AssessmentResponse from(Assessment a) {
    return new AssessmentResponse(
        a.getId(),
        a.getTeacherClass().getId(),
        a.getTitle(),
        a.getDescription(),
        a.getAssessmentType() == null ? AssessmentType.FORMATIVE : a.getAssessmentType(),
        a.getCreatedAt(),
        a.getFiles().size(),
        a.getAnswers().size());
  }
}
