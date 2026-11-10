package com.example.backend.dto;

import com.example.backend.entity.Classroom;
import com.example.backend.entity.User;

import java.time.LocalDateTime;

public record ClassroomResponse(Long id, String name, String subject, String description,
                                Long teacherId, String teacherName, LocalDateTime createdAt) {
    public static ClassroomResponse from(Classroom c) {
        User t = c.getTeacher();
        return new ClassroomResponse(c.getId(), c.getName(), c.getSubject(), c.getDescription(),
                t.getId(), t.getFirstName() + " " + t.getLastName(), c.getCreatedAt());
    }
}
