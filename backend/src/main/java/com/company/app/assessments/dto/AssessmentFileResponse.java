package com.company.app.assessments.dto;

import com.company.app.assessments.entity.AssessmentFile;
import com.company.app.assessments.entity.AssessmentFileType;

public record AssessmentFileResponse(
    Long id, Long assessmentId, String title, String filePath, AssessmentFileType fileType) {
  public static AssessmentFileResponse from(AssessmentFile f) {
    return new AssessmentFileResponse(
        f.getId(), f.getAssessment().getId(), f.getTitle(), f.getFilePath(), f.getFileType());
  }
}
