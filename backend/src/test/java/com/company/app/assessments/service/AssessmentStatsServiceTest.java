package com.company.app.assessments.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.company.app.assessments.dto.AssessmentResultsResponse;
import com.company.app.assessments.dto.ClassReportResponse;
import com.company.app.assessments.entity.Assessment;
import com.company.app.assessments.entity.AssessmentType;
import com.company.app.assessments.entity.StudentAnswer;
import com.company.app.classrooms.entity.Student;
import com.company.app.classrooms.entity.TeacherClass;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import org.junit.jupiter.api.Test;

class AssessmentStatsServiceTest {

  private final AssessmentStatsService service = new AssessmentStatsService();

  @Test
  void meanAndMedianHandleEmptyOddAndEvenLists() {
    assertNull(service.mean(List.of()));
    assertNull(service.median(List.of()));
    assertNull(service.min(List.of()));
    assertNull(service.max(List.of()));

    List<BigDecimal> odd =
        List.of(new BigDecimal("90"), new BigDecimal("70"), new BigDecimal("80"));
    assertEquals(new BigDecimal("80.00"), service.mean(odd));
    assertEquals(new BigDecimal("80.00"), service.median(odd));
    assertEquals(new BigDecimal("70.00"), service.min(odd));
    assertEquals(new BigDecimal("90.00"), service.max(odd));

    List<BigDecimal> even =
        List.of(
            new BigDecimal("60"),
            new BigDecimal("90"),
            new BigDecimal("75"),
            new BigDecimal("80"));
    assertEquals(new BigDecimal("76.25"), service.mean(even));
    assertEquals(new BigDecimal("77.50"), service.median(even));
  }

  @Test
  void buildAssessmentResultsExcludesUnscoredFromStatsAndShowsStatuses() {
    TeacherClass classroom = classroom(1L, "Grade 7 - Rizal", "Math");
    Assessment quiz = assessment(10L, classroom, "Quiz 1", AssessmentType.FORMATIVE, Instant.now());

    Student s1 = student(1L, classroom, "Ana", "Cruz");
    Student s2 = student(2L, classroom, "Ben", "Diaz");
    Student s3 = student(3L, classroom, "Cara", "Santos");

    StudentAnswer a1 = answer(100L, quiz, s1, new BigDecimal("85.00"));
    StudentAnswer a2 = answer(101L, quiz, s2, null); // Submitted, not yet scored
    // s3 has no answer -> "No scores"

    AssessmentResultsResponse results =
        service.buildAssessmentResults(quiz, List.of(s1, s2, s3), List.of(a1, a2));

    assertEquals(3, results.totalStudents());
    assertEquals(1, results.scoredCount());
    assertEquals(new BigDecimal("85.00"), results.averageScore());
    assertEquals(new BigDecimal("85.00"), results.highestScore());
    assertEquals(new BigDecimal("85.00"), results.lowestScore());
    assertEquals(new BigDecimal("85.00"), results.medianScore());

    assertEquals("Scored", results.studentScores().get(0).status());
    assertTrue(results.studentScores().get(0).passing());
    assertEquals("Submitted", results.studentScores().get(1).status());
    assertNull(results.studentScores().get(1).score());
    assertEquals("No scores", results.studentScores().get(2).status());
    assertNull(results.studentScores().get(2).score());
  }

  @Test
  void buildClassReportComputesTypeBreakdownsStudentAveragesAndFilters() {
    TeacherClass classroom = classroom(1L, "Grade 8 - Luna", "Science");
    Instant day1 = LocalDate.of(2026, 10, 1).atStartOfDay(ZoneId.systemDefault()).toInstant();
    Instant day2 = LocalDate.of(2026, 10, 10).atStartOfDay(ZoneId.systemDefault()).toInstant();

    Assessment formative = assessment(1L, classroom, "Seatwork", AssessmentType.FORMATIVE, day1);
    Assessment summative = assessment(2L, classroom, "Midterm", AssessmentType.SUMMATIVE, day2);

    Student s1 = student(1L, classroom, "Ana", "Cruz");
    Student s2 = student(2L, classroom, "Ben", "Diaz");

    List<StudentAnswer> answers =
        List.of(
            answer(1L, formative, s1, new BigDecimal("80.00")),
            answer(2L, formative, s2, new BigDecimal("60.00")),
            answer(3L, summative, s1, new BigDecimal("90.00")),
            answer(4L, summative, s2, null) // unscored, excluded from averages
            );

    ClassReportResponse full =
        service.buildClassReport(
            classroom, List.of(s1, s2), List.of(formative, summative), answers, null, null, null);

    assertEquals(new BigDecimal("76.67"), full.overallAverage());
    assertEquals(1, full.formative().assessmentCount());
    assertEquals(2, full.formative().scoredEntries());
    assertEquals(new BigDecimal("70.00"), full.formative().averageScore());
    assertEquals(new BigDecimal("50.00"), full.formative().passingRate());

    assertEquals(1, full.summative().assessmentCount());
    assertEquals(1, full.summative().scoredEntries());
    assertEquals(new BigDecimal("90.00"), full.summative().averageScore());
    assertEquals(new BigDecimal("100.00"), full.summative().passingRate());

    assertEquals(new BigDecimal("85.00"), full.students().get(0).overallAverage());
    assertTrue(full.students().get(0).passing());
    assertEquals(new BigDecimal("60.00"), full.students().get(1).overallAverage());
    assertFalse(full.students().get(1).passing());

    // Filter by SUMMATIVE and date range
    ClassReportResponse filtered =
        service.buildClassReport(
            classroom,
            List.of(s1, s2),
            List.of(formative, summative),
            answers,
            AssessmentType.SUMMATIVE,
            LocalDate.of(2026, 10, 5),
            LocalDate.of(2026, 10, 15));
    assertEquals(1, filtered.totalAssessments());
    assertEquals("Midterm", filtered.assessments().get(0).title());
  }

  private TeacherClass classroom(Long id, String section, String subject) {
    TeacherClass c = new TeacherClass();
    c.setSection(section);
    c.setSubject(subject);
    return c;
  }

  private Student student(Long id, TeacherClass classroom, String first, String last) {
    Student s = new Student();
    s.setFirstName(first);
    s.setLastName(last);
    s.setTeacherClass(classroom);
    setId(s, id);
    return s;
  }

  private Assessment assessment(
      Long id, TeacherClass classroom, String title, AssessmentType type, Instant createdAt) {
    Assessment a = new Assessment();
    a.setTeacherClass(classroom);
    a.setTitle(title);
    a.setAssessmentType(type);
    a.setCreatedAt(createdAt);
    setId(a, id);
    return a;
  }

  private StudentAnswer answer(Long id, Assessment assessment, Student student, BigDecimal score) {
    StudentAnswer ans = new StudentAnswer();
    ans.setAssessment(assessment);
    ans.setStudent(student);
    ans.setFilePath("answer.pdf");
    ans.setFinalScore(score);
    setId(ans, id);
    return ans;
  }

  private void setId(Object target, Long id) {
    try {
      var field = target.getClass().getDeclaredField("id");
      field.setAccessible(true);
      field.set(target, id);
    } catch (ReflectiveOperationException e) {
      throw new RuntimeException(e);
    }
  }
}
