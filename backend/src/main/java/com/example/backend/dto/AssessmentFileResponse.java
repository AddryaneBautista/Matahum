package com.example.backend.dto;

import com.example.backend.entity.AssessmentFile;
import com.example.backend.entity.AssessmentFileType;

public record AssessmentFileResponse(
    Long id, Long assessmentId, String title, String filePath, AssessmentFileType fileType) {
  public static AssessmentFileResponse from(AssessmentFile f) {
    return new AssessmentFileResponse(
        f.getId(), f.getAssessment().getId(), f.getTitle(), f.getFilePath(), f.getFileType());
  }
}
