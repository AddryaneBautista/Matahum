package com.company.app.assessments.dto;

import java.util.List;

public record StudentAnswerAnalysisResponse(
    String status,
    String message,
    String summary,
    List<String> strengths,
    List<String> improvementAreas) {
  public static StudentAnswerAnalysisResponse placeholder() {
    return new StudentAnswerAnalysisResponse(
        "review",
        "The student’s output shows a clear and thorough understanding of the passage. They accurately identified the main idea, supported their points with relevant details from the text, and demonstrated strong inferencing skills.",
        "",
        List.of(),
        List.of());
  }
}
