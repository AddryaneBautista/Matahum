package com.example.backend.repository;
import com.example.backend.entity.StudentAnswer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface StudentAnswerRepository extends JpaRepository<StudentAnswer,Long> { List<StudentAnswer> findByAssessmentIdOrderByIdDesc(Long assessmentId); }
