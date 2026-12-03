package com.company.app.assessments.repository;

import com.company.app.assessments.entity.AssessmentFile;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AssessmentFileRepository extends JpaRepository<AssessmentFile, Long> {
  List<AssessmentFile> findByAssessmentIdOrderByIdDesc(Long assessmentId);
}
