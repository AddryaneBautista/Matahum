package com.example.backend.dto;

import java.time.LocalDateTime;

import com.example.backend.entity.Assessment;
import com.example.backend.entity.Question;

public record AssessmentResponse(Long id, Long classroomId, String title, String description,
                                 LocalDateTime dueDate, boolean published, int questionCount,
                                 int totalPoints, LocalDateTime createdAt) {
    public static AssessmentResponse from(Assessment a) {
        int total = a.getQuestions().stream().mapToInt(Question::getPoints).sum();
        return new AssessmentResponse(a.getId(), a.getClassroom().getId(), a.getTitle(),
                a.getDescription(), a.getDueDate(), a.isPublished(),
                a.getQuestions().size(), total, a.getCreatedAt());
    }
}
