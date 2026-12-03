package com.company.app.assessments.dto;

import com.company.app.assessments.entity.Assessment;

public record AssessmentResponse(
    Long id, Long classId, String title, String description, int fileCount, int answerCount) {
  public static AssessmentResponse from(Assessment a) {
    return new AssessmentResponse(
        a.getId(),
        a.getTeacherClass().getId(),
        a.getTitle(),
        a.getDescription(),
        a.getFiles().size(),
        a.getAnswers().size());
  }
}
