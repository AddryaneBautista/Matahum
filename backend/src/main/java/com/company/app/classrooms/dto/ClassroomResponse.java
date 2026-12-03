package com.company.app.classrooms.dto;

import com.company.app.classrooms.entity.TeacherClass;

public record ClassroomResponse(
    Long id, String classCode, String section, String subject, Long teacherId, int studentCount) {
  public static ClassroomResponse from(TeacherClass c) {
    return new ClassroomResponse(
        c.getId(),
        c.getClassCode(),
        c.getSection(),
        c.getSubject(),
        c.getTeacher().getId(),
        c.getStudents().size());
  }
}
