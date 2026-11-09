package com.example.backend.dto;

import com.example.backend.entity.Teacher;

public record TeacherResponse(Long id, UserResponse user, String department) {
    public static TeacherResponse from(Teacher t) {
        return new TeacherResponse(t.getId(), UserResponse.from(t.getUser()), t.getDepartment());
    }
}
