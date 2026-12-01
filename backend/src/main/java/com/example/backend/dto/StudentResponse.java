package com.example.backend.dto;

import com.example.backend.entity.Student;

public record StudentResponse(
    Long id, Long classId, String firstName, String middleName, String lastName) {
  public static StudentResponse from(Student s) {
    return new StudentResponse(
        s.getId(),
        s.getTeacherClass().getId(),
        s.getFirstName(),
        s.getMiddleName(),
        s.getLastName());
  }
}
