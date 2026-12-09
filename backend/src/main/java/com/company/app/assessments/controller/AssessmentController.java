package com.company.app.assessments.controller;

import com.company.app.assessments.dto.AssessmentFileRequest;
import com.company.app.assessments.dto.AssessmentFileResponse;
import com.company.app.assessments.dto.AssessmentRequest;
import com.company.app.assessments.dto.AssessmentResponse;
import com.company.app.assessments.dto.AssessmentResultsResponse;
import com.company.app.assessments.dto.AssessmentTypeUpdateRequest;
import com.company.app.assessments.dto.ClassReportResponse;
import com.company.app.assessments.dto.StudentAnswerRequest;
import com.company.app.assessments.dto.StudentAnswerAnalysisResponse;
import com.company.app.assessments.dto.StudentAnswerResponse;
import com.company.app.assessments.dto.StudentAnswerReviewRequest;
import com.company.app.assessments.entity.Assessment;
import com.company.app.assessments.entity.AssessmentFile;
import com.company.app.assessments.entity.AssessmentFileType;
import com.company.app.assessments.entity.AssessmentType;
import com.company.app.assessments.entity.StudentAnswer;
import com.company.app.assessments.repository.AssessmentFileRepository;
import com.company.app.assessments.repository.AssessmentRepository;
import com.company.app.assessments.repository.StudentAnswerRepository;
import com.company.app.assessments.service.AssessmentStatsService;
import com.company.app.classrooms.entity.Student;
import com.company.app.classrooms.entity.TeacherClass;
import com.company.app.classrooms.repository.StudentRepository;
import com.company.app.common.AccessService;
import com.company.app.common.exceptions.ApiException;
import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@Transactional
public class AssessmentController {

  private final AssessmentRepository assessments;
  private final AssessmentFileRepository files;
  private final StudentAnswerRepository answers;
  private final StudentRepository students;
  private final AccessService access;
  private final AssessmentStatsService statsService;

  public AssessmentController(
      AssessmentRepository assessments,
      AssessmentFileRepository files,
      StudentAnswerRepository answers,
      StudentRepository students,
      AccessService access,
      AssessmentStatsService statsService) {
    this.assessments = assessments;
    this.files = files;
    this.answers = answers;
    this.students = students;
    this.access = access;
    this.statsService = statsService;
  }

  @PostMapping("/api/classrooms/{classId}/assessments")
  public ResponseEntity<AssessmentResponse> create(
      @PathVariable String classId,
      @Valid @RequestBody AssessmentRequest req,
      Authentication auth) {
    Assessment a = new Assessment();
    a.setTeacherClass(access.ownedClass(classId, auth));
    a.setTitle(req.title());
    a.setDescription(req.description());
    a.setAssessmentType(
        req.assessmentType() == null ? AssessmentType.FORMATIVE : req.assessmentType());
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(AssessmentResponse.from(assessments.save(a)));
  }

  @GetMapping("/api/classrooms/{classId}/assessments")
  public List<AssessmentResponse> list(@PathVariable String classId, Authentication auth) {
    TeacherClass classroom = access.ownedClass(classId, auth);
    return assessments.findByTeacherClassIdOrderByIdDesc(classroom.getId()).stream()
        .map(AssessmentResponse::from)
        .toList();
  }

  @GetMapping("/api/assessments/{id}")
  public AssessmentResponse getOne(@PathVariable Long id, Authentication auth) {
    return AssessmentResponse.from(access.ownedAssessment(id, auth));
  }

  @PutMapping("/api/assessments/{id}")
  public AssessmentResponse update(
      @PathVariable Long id, @Valid @RequestBody AssessmentRequest req, Authentication auth) {
    Assessment a = access.ownedAssessment(id, auth);
    a.setTitle(req.title());
    a.setDescription(req.description());
    if (req.assessmentType() != null) {
      a.setAssessmentType(req.assessmentType());
    }
    return AssessmentResponse.from(assessments.save(a));
  }

  @PatchMapping("/api/assessments/{id}/type")
  public AssessmentResponse updateType(
      @PathVariable Long id,
      @Valid @RequestBody AssessmentTypeUpdateRequest req,
      Authentication auth) {
    Assessment a = access.ownedAssessment(id, auth);
    a.setAssessmentType(req.assessmentType());
    return AssessmentResponse.from(assessments.save(a));
  }

  @GetMapping("/api/assessments/{id}/results")
  public AssessmentResultsResponse results(@PathVariable Long id, Authentication auth) {
    Assessment a = access.ownedAssessment(id, auth);
    List<Student> classStudents =
        students.findByTeacherClassIdOrderByLastNameAscFirstNameAsc(a.getTeacherClass().getId());
    List<StudentAnswer> assessmentAnswers = answers.findByAssessmentIdOrderByIdDesc(a.getId());
    return statsService.buildAssessmentResults(a, classStudents, assessmentAnswers);
  }

  @GetMapping("/api/classrooms/{classId}/reports")
  public ClassReportResponse report(
      @PathVariable String classId,
      @RequestParam(required = false) AssessmentType type,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
          LocalDate from,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
      Authentication auth) {
    TeacherClass classroom = access.ownedClass(classId, auth);
    List<Student> classStudents =
        students.findByTeacherClassIdOrderByLastNameAscFirstNameAsc(classroom.getId());
    List<Assessment> classAssessments =
        assessments.findByTeacherClassIdOrderByIdDesc(classroom.getId());
    List<StudentAnswer> classAnswers = answers.findByClassIdWithDetails(classroom.getId());
    return statsService.buildClassReport(
        classroom, classStudents, classAssessments, classAnswers, type, from, to);
  }

  @GetMapping("/api/classrooms/{classId}/reports/export")
  public ResponseEntity<String> exportReportCsv(
      @PathVariable String classId,
      @RequestParam(required = false) AssessmentType type,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
          LocalDate from,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
      Authentication auth) {
    ClassReportResponse report = report(classId, type, from, to, auth);
    String csv = statsService.toCsv(report);
    String filename = "matahum-report-" + report.section().replaceAll("\\s+", "-") + ".csv";
    return ResponseEntity.ok()
        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
        .contentType(MediaType.parseMediaType("text/csv; charset=UTF-8"))
        .body(csv);
  }

  @DeleteMapping("/api/assessments/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
    assessments.delete(access.ownedAssessment(id, auth));
    return ResponseEntity.noContent().build();
  }

  @GetMapping("/api/assessments/{id}/files")
  public List<AssessmentFileResponse> files(@PathVariable Long id, Authentication auth) {
    access.ownedAssessment(id, auth);
    return files.findByAssessmentIdOrderByIdDesc(id).stream()
        .map(AssessmentFileResponse::from)
        .toList();
  }

  @PostMapping("/api/assessments/{id}/files")
  public ResponseEntity<AssessmentFileResponse> addFile(
      @PathVariable Long id, @Valid @RequestBody AssessmentFileRequest req, Authentication auth) {
    AssessmentFile f = new AssessmentFile();
    f.setAssessment(access.ownedAssessment(id, auth));
    f.setTitle(req.title());
    f.setFilePath(req.filePath());
    f.setFileType(req.fileType() == null ? AssessmentFileType.other : req.fileType());
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(AssessmentFileResponse.from(files.save(f)));
  }

  @DeleteMapping("/api/assessment-files/{fileId}")
  public ResponseEntity<Void> deleteFile(@PathVariable Long fileId, Authentication auth) {
    AssessmentFile f =
        files
            .findById(fileId)
            .orElseThrow(() -> ApiException.notFound("Assessment file not found"));
    access.ownedAssessment(f.getAssessment().getId(), auth);
    files.delete(f);
    return ResponseEntity.noContent().build();
  }

  @GetMapping("/api/assessments/{id}/answers")
  public List<StudentAnswerResponse> answers(@PathVariable Long id, Authentication auth) {
    access.ownedAssessment(id, auth);
    return answers.findByAssessmentIdOrderByIdDesc(id).stream()
        .map(StudentAnswerResponse::from)
        .toList();
  }

  @PostMapping("/api/assessments/{id}/answers")
  public ResponseEntity<StudentAnswerResponse> addAnswer(
      @PathVariable Long id, @Valid @RequestBody StudentAnswerRequest req, Authentication auth) {
    Assessment a = access.ownedAssessment(id, auth);
    Student student =
        students
            .findById(req.studentId())
            .filter(s -> s.getTeacherClass().getId().equals(a.getTeacherClass().getId()))
            .orElseThrow(
                () -> ApiException.badRequest("Student must belong to the assessment class"));
    StudentAnswer ans = new StudentAnswer();
    ans.setAssessment(a);
    ans.setStudent(student);
    ans.setFilePath(req.filePath());
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(StudentAnswerResponse.from(answers.save(ans)));
  }

  @PatchMapping("/api/student-answers/{answerId}")
  public StudentAnswerResponse review(
      @PathVariable Long answerId,
      @Valid @RequestBody StudentAnswerReviewRequest req,
      Authentication auth) {
    StudentAnswer a =
        answers
            .findById(answerId)
            .orElseThrow(() -> ApiException.notFound("Student answer not found"));
    access.ownedAssessment(a.getAssessment().getId(), auth);
    a.setTeacherFeedback(req.teacherFeedback());
    a.setFinalScore(req.finalScore());
    return StudentAnswerResponse.from(answers.save(a));
  }

  @PostMapping("/api/student-answers/{answerId}/analysis")
  public StudentAnswerAnalysisResponse analyzeAnswer(
      @PathVariable Long answerId, Authentication auth) {
    StudentAnswer answer =
        answers
            .findById(answerId)
            .orElseThrow(() -> ApiException.notFound("Student answer not found"));
    access.ownedAssessment(answer.getAssessment().getId(), auth);
    return StudentAnswerAnalysisResponse.placeholder();
  }
}
