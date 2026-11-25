package com.example.backend.repository;

import com.example.backend.entity.StudentAnswer;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentAnswerRepository extends JpaRepository<StudentAnswer, Long> {
  List<StudentAnswer> findByAssessmentIdOrderByIdDesc(Long assessmentId);
}
