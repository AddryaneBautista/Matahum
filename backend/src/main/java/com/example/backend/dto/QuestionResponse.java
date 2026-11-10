package com.example.backend.dto;

import com.example.backend.entity.Question;
import com.example.backend.entity.QuestionType;

import java.util.List;

public record QuestionResponse(Long id, String text, QuestionType type, List<String> options,
                               int points, String correctAnswer) {
    public static QuestionResponse from(Question q) {
        return new QuestionResponse(q.getId(), q.getText(), q.getType(), List.copyOf(q.getOptions()),
                q.getPoints(), q.getCorrectAnswer());
    }
}
