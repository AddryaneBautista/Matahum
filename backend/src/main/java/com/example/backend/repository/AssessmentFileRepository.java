package com.example.backend.repository;
import com.example.backend.entity.AssessmentFile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface AssessmentFileRepository extends JpaRepository<AssessmentFile,Long> { List<AssessmentFile> findByAssessmentIdOrderByIdDesc(Long assessmentId); }
