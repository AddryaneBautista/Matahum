package com.company.app.assessments.service;

import com.company.app.assessments.dto.AssessmentResultsResponse;
import com.company.app.assessments.dto.AssessmentResultsResponse.StudentScoreRow;
import com.company.app.assessments.dto.ClassReportResponse;
import com.company.app.assessments.dto.ClassReportResponse.AssessmentSummary;
import com.company.app.assessments.dto.ClassReportResponse.StudentSummary;
import com.company.app.assessments.dto.ClassReportResponse.TypeBreakdown;
import com.company.app.assessments.entity.Assessment;
import com.company.app.assessments.entity.AssessmentType;
import com.company.app.assessments.entity.StudentAnswer;
import com.company.app.classrooms.entity.Student;
import com.company.app.classrooms.entity.TeacherClass;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class AssessmentStatsService {

  public static final BigDecimal PASSING_THRESHOLD = new BigDecimal("75.00");
  private static final BigDecimal ONE_HUNDRED = new BigDecimal("100.00");

  public BigDecimal mean(List<BigDecimal> values) {
    if (values == null || values.isEmpty()) {
      return null;
    }
    
    BigDecimal sum = BigDecimal.ZERO;
    for (BigDecimal v : values) {
      sum = sum.add(v);
    }
    return sum.divide(BigDecimal.valueOf(values.size()), 2, RoundingMode.HALF_UP);
  }

  public BigDecimal median(List<BigDecimal> values) {
    if (values == null || values.isEmpty()) {
      return null;
    }
    List<BigDecimal> sorted = new ArrayList<>(values);
    sorted.sort(Comparator.naturalOrder());
    int n = sorted.size();
    if (n % 2 == 1) {
      return sorted.get(n / 2).setScale(2, RoundingMode.HALF_UP);
    }
    BigDecimal left = sorted.get((n / 2) - 1);
    BigDecimal right = sorted.get(n / 2);
    return left.add(right).divide(BigDecimal.valueOf(2), 2, RoundingMode.HALF_UP);
  }

  public BigDecimal min(List<BigDecimal> values) {
    if (values == null || values.isEmpty()) {
      return null;
    }
    return values.stream().min(Comparator.naturalOrder()).get().setScale(2, RoundingMode.HALF_UP);
  }

  public BigDecimal max(List<BigDecimal> values) {
    if (values == null || values.isEmpty()) {
      return null;
    }
    return values.stream().max(Comparator.naturalOrder()).get().setScale(2, RoundingMode.HALF_UP);
  }

  public boolean isPassing(BigDecimal score) {
    return score != null && score.compareTo(PASSING_THRESHOLD) >= 0;
  }

  public AssessmentResultsResponse buildAssessmentResults(
      Assessment assessment, List<Student> students, List<StudentAnswer> answers) {
    Map<Long, StudentAnswer> byStudentId =
        answers.stream()
            .collect(Collectors.toMap(a -> a.getStudent().getId(), Function.identity(), (a, b) -> a));

    List<StudentScoreRow> rows = new ArrayList<>(students.size());
    List<BigDecimal> scoredValues = new ArrayList<>();

    for (Student s : students) {
      StudentAnswer answer = byStudentId.get(s.getId());
      String status;
      BigDecimal score = null;
      Boolean passing = null;

      if (answer == null) {
        status = "No scores";
      } else if (answer.getFinalScore() == null) {
        status = "Submitted";
      } else {
        status = "Scored";
        score = answer.getFinalScore().setScale(2, RoundingMode.HALF_UP);
        passing = isPassing(score);
        scoredValues.add(score);
      }

      rows.add(
          new StudentScoreRow(
              s.getId(),
              s.getFirstName() + " " + s.getLastName(),
              answer == null ? null : answer.getId(),
              status,
              score,
              passing));
    }

    return new AssessmentResultsResponse(
        assessment.getId(),
        assessment.getTitle(),
        effectiveType(assessment),
        assessment.getCreatedAt(),
        PASSING_THRESHOLD,
        students.size(),
        scoredValues.size(),
        mean(scoredValues),
        max(scoredValues),
        min(scoredValues),
        median(scoredValues),
        rows);
  }

  public ClassReportResponse buildClassReport(
      TeacherClass classroom,
      List<Student> students,
      List<Assessment> assessments,
      List<StudentAnswer> answers,
      AssessmentType typeFilter,
      LocalDate fromDate,
      LocalDate toDate) {
    List<Assessment> filteredAssessments =
        assessments.stream()
            .filter(a -> typeFilter == null || effectiveType(a) == typeFilter)
            .filter(a -> matchesDateRange(a, fromDate, toDate))
            .toList();

    Set<Long> includedAssessmentIds =
        filteredAssessments.stream().map(Assessment::getId).collect(Collectors.toSet());

    List<StudentAnswer> includedAnswers =
        answers.stream()
            .filter(a -> includedAssessmentIds.contains(a.getAssessment().getId()))
            .toList();

    Map<Long, List<StudentAnswer>> answersByAssessment =
        includedAnswers.stream().collect(Collectors.groupingBy(a -> a.getAssessment().getId()));

    List<AssessmentSummary> assessmentSummaries = new ArrayList<>(filteredAssessments.size());
    for (Assessment a : filteredAssessments) {
      List<BigDecimal> scores =
          answersByAssessment.getOrDefault(a.getId(), List.of()).stream()
              .map(StudentAnswer::getFinalScore)
              .filter(Objects::nonNull)
              .toList();

      assessmentSummaries.add(
          new AssessmentSummary(
              a.getId(),
              a.getTitle(),
              effectiveType(a),
              a.getCreatedAt(),
              students.size(),
              scores.size(),
              min(scores),
              max(scores),
              mean(scores),
              median(scores)));
    }

    List<BigDecimal> allScoredValues =
        includedAnswers.stream()
            .map(StudentAnswer::getFinalScore)
            .filter(Objects::nonNull)
            .toList();

    TypeBreakdown formativeBreakdown =
        buildTypeBreakdown(AssessmentType.FORMATIVE, filteredAssessments, answersByAssessment);
    TypeBreakdown summativeBreakdown =
        buildTypeBreakdown(AssessmentType.SUMMATIVE, filteredAssessments, answersByAssessment);

    Map<Long, List<StudentAnswer>> answersByStudent =
        includedAnswers.stream().collect(Collectors.groupingBy(a -> a.getStudent().getId()));

    List<StudentSummary> studentSummaries = new ArrayList<>(students.size());
    for (Student s : students) {
      List<StudentAnswer> mine = answersByStudent.getOrDefault(s.getId(), List.of());
      List<BigDecimal> formativeScores = new ArrayList<>();
      List<BigDecimal> summativeScores = new ArrayList<>();
      List<BigDecimal> overallScores = new ArrayList<>();

      for (StudentAnswer ans : mine) {
        if (ans.getFinalScore() == null) {
          continue;
        }
        overallScores.add(ans.getFinalScore());
        if (effectiveType(ans.getAssessment()) == AssessmentType.FORMATIVE) {
          formativeScores.add(ans.getFinalScore());
        } else {
          summativeScores.add(ans.getFinalScore());
        }
      }

      BigDecimal overallAvg = mean(overallScores);
      studentSummaries.add(
          new StudentSummary(
              s.getId(),
              s.getFirstName() + " " + s.getLastName(),
              mean(formativeScores),
              mean(summativeScores),
              overallAvg,
              overallScores.size(),
              overallAvg == null ? null : isPassing(overallAvg)));
    }

    return new ClassReportResponse(
        classroom.getId(),
        classroom.getSection(),
        classroom.getSubject(),
        PASSING_THRESHOLD,
        mean(allScoredValues),
        filteredAssessments.size(),
        students.size(),
        formativeBreakdown,
        summativeBreakdown,
        assessmentSummaries,
        studentSummaries);
  }

  public String toCsv(ClassReportResponse report) {
    StringBuilder sb = new StringBuilder();
    sb.append("Class,").append(csvCell(report.section() + " - " + report.subject())).append("\n");
    sb.append("Passing Threshold,").append(report.passingThreshold()).append("%\n");
    sb.append("Overall Class Average,").append(formatScore(report.overallAverage())).append("\n\n");

    sb.append("Type Breakdown\n");
    sb.append("Type,Assessments,Scored Entries,Average Score,Passing Rate\n");
    appendTypeCsvRow(sb, "Formative", report.formative());
    appendTypeCsvRow(sb, "Summative", report.summative());
    sb.append("\n");

    sb.append("Assessment Summary\n");
    sb.append("Title,Type,Date,Scored,Total Students,Min,Max,Mean,Median\n");
    for (AssessmentSummary a : report.assessments()) {
      sb.append(csvCell(a.title()))
          .append(",")
          .append(a.assessmentType().name())
          .append(",")
          .append(a.createdAt() == null ? "" : a.createdAt().toString())
          .append(",")
          .append(a.scoredCount())
          .append(",")
          .append(a.totalStudents())
          .append(",")
          .append(formatScore(a.minScore()))
          .append(",")
          .append(formatScore(a.maxScore()))
          .append(",")
          .append(formatScore(a.meanScore()))
          .append(",")
          .append(formatScore(a.medianScore()))
          .append("\n");
    }
    sb.append("\n");

    sb.append("Student Summary\n");
    sb.append("Student,Formative Avg,Summative Avg,Overall Avg,Assessments Scored,Status\n");
    for (StudentSummary s : report.students()) {
      String status =
          s.passing() == null ? "No scores" : (s.passing() ? "Passing" : "Below passing");
      sb.append(csvCell(s.studentName()))
          .append(",")
          .append(formatScore(s.formativeAverage()))
          .append(",")
          .append(formatScore(s.summativeAverage()))
          .append(",")
          .append(formatScore(s.overallAverage()))
          .append(",")
          .append(s.scoredCount())
          .append(",")
          .append(status)
          .append("\n");
    }

    return sb.toString();
  }

  private TypeBreakdown buildTypeBreakdown(
      AssessmentType type,
      List<Assessment> assessments,
      Map<Long, List<StudentAnswer>> answersByAssessment) {
    List<Assessment> matching =
        assessments.stream().filter(a -> effectiveType(a) == type).toList();
    List<BigDecimal> scores = new ArrayList<>();
    for (Assessment a : matching) {
      for (StudentAnswer ans : answersByAssessment.getOrDefault(a.getId(), List.of())) {
        if (ans.getFinalScore() != null) {
          scores.add(ans.getFinalScore());
        }
      }
    }
    BigDecimal passingRate = null;
    if (!scores.isEmpty()) {
      long passingCount = scores.stream().filter(this::isPassing).count();
      passingRate =
          BigDecimal.valueOf(passingCount)
              .multiply(ONE_HUNDRED)
              .divide(BigDecimal.valueOf(scores.size()), 2, RoundingMode.HALF_UP);
    }
    return new TypeBreakdown(matching.size(), scores.size(), mean(scores), passingRate);
  }

  private AssessmentType effectiveType(Assessment a) {
    return a.getAssessmentType() == null ? AssessmentType.FORMATIVE : a.getAssessmentType();
  }

  private boolean matchesDateRange(Assessment assessment, LocalDate fromDate, LocalDate toDate) {
    if (fromDate == null && toDate == null) {
      return true;
    }
    if (assessment.getCreatedAt() == null) {
      return true;
    }
    LocalDate createdDate = assessment.getCreatedAt().atZone(ZoneId.systemDefault()).toLocalDate();
    if (fromDate != null && createdDate.isBefore(fromDate)) {
      return false;
    }
    if (toDate != null && createdDate.isAfter(toDate)) {
      return false;
    }
    return true;
  }

  private void appendTypeCsvRow(StringBuilder sb, String label, TypeBreakdown breakdown) {
    sb.append(label)
        .append(",")
        .append(breakdown.assessmentCount())
        .append(",")
        .append(breakdown.scoredEntries())
        .append(",")
        .append(formatScore(breakdown.averageScore()))
        .append(",")
        .append(formatScore(breakdown.passingRate()))
        .append("\n");
  }

  private String formatScore(BigDecimal score) {
    return score == null ? "Not yet scored" : score.toPlainString() + "%";
  }

  private String csvCell(String value) {
    if (value == null) {
      return "";
    }
    if (value.contains(",") || value.contains("\"") || value.contains("\n")) {
      return "\"" + value.replace("\"", "\"\"") + "\"";
    }
    return value;
  }
}
