package com.company.app.assessments.repository;

import com.company.app.assessments.entity.Assessment;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AssessmentRepository extends JpaRepository<Assessment, Long> {
  List<Assessment> findByTeacherClassIdOrderByIdDesc(Long classId);
}
