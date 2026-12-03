package com.company.app.classrooms.repository;

import com.company.app.classrooms.entity.Student;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
  List<Student> findByTeacherClassIdOrderByLastNameAscFirstNameAsc(Long classId);
}
