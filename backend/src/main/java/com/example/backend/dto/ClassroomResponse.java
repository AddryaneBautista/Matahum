package com.example.backend.dto;

import com.example.backend.entity.SchoolClass;

public record ClassroomResponse(
    Long id, String name, String section, String subject, Long teacherId, int studentCount) {
  public static ClassroomResponse from(SchoolClass c) {
    return new ClassroomResponse(
        c.getId(),
        c.getSection(),
        c.getSection(),
        c.getSubject(),
        c.getTeacher().getId(),
        c.getStudents().size());
  }
}
