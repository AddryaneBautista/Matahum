package com.company.app.classrooms.repository;

import com.company.app.classrooms.entity.TeacherClass;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TeacherClassRepository extends JpaRepository<TeacherClass, Long> {
  List<TeacherClass> findByTeacherIdOrderBySectionAsc(Long teacherId);

  boolean existsByClassCode(String classCode);

  Optional<TeacherClass> findByClassCode(String classCode);
}
