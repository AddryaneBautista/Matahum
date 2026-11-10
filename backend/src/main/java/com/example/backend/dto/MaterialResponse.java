package com.example.backend.dto;

import com.example.backend.entity.Material;

import java.time.LocalDateTime;

public record MaterialResponse(Long id, Long classroomId, String title, String description,
                               String fileUrl, LocalDateTime createdAt) {
    public static MaterialResponse from(Material m) {
        return new MaterialResponse(m.getId(), m.getClassroom().getId(), m.getTitle(),
                m.getDescription(), m.getFileUrl(), m.getCreatedAt());
    }
}
