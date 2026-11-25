package com.example.backend.repository;

import com.example.backend.entity.AssessmentFile;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AssessmentFileRepository extends JpaRepository<AssessmentFile, Long> {
  List<AssessmentFile> findByAssessmentIdOrderByIdDesc(Long assessmentId);
}
