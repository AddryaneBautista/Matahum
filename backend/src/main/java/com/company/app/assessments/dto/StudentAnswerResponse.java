package com.company.app.assessments.dto;

import com.company.app.assessments.entity.StudentAnswer;
import java.math.BigDecimal;

public record StudentAnswerResponse(
    Long id,
    Long assessmentId,
    Long studentId,
    String studentName,
    String filePath,
    String teacherFeedback,
    BigDecimal finalScore) {
  public static StudentAnswerResponse from(StudentAnswer a) {
    var s = a.getStudent();
    return new StudentAnswerResponse(
        a.getId(),
        a.getAssessment().getId(),
        s.getId(),
        s.getFirstName() + " " + s.getLastName(),
        a.getFilePath(),
        a.getTeacherFeedback(),
        a.getFinalScore());
  }
}
