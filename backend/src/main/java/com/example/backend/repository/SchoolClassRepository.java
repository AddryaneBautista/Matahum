package com.example.backend.repository;

import com.example.backend.entity.SchoolClass;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SchoolClassRepository extends JpaRepository<SchoolClass, Long> {
  List<SchoolClass> findByTeacherIdOrderBySectionAsc(Long teacherId);
}
