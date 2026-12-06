package com.company.app.assessments.repository;

import com.company.app.assessments.entity.StudentAnswer;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface StudentAnswerRepository extends JpaRepository<StudentAnswer, Long> {
  List<StudentAnswer> findByAssessmentIdOrderByIdDesc(Long assessmentId);

  @Query(
      "select sa from student_answers sa join fetch sa.student join fetch sa.assessment "
          + "where sa.assessment.teacherClass.id = :classId")
  List<StudentAnswer> findByClassIdWithDetails(@Param("classId") Long classId);
}
