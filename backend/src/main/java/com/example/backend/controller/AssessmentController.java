package com.example.backend.controller;

import com.example.backend.dto.*;
import com.example.backend.entity.*;
import com.example.backend.exception.ApiException;
import com.example.backend.repository.*;
import com.example.backend.service.AccessService;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@Transactional
public class AssessmentController {

    private final AssessmentRepository assessments;
    private final AssessmentFileRepository files;
    private final StudentAnswerRepository answers;
    private final StudentRepository students;
    private final AccessService access;

    public AssessmentController(
            AssessmentRepository assessments,
            AssessmentFileRepository files,
            StudentAnswerRepository answers,
            StudentRepository students,
            AccessService access
    ) {
        this.assessments = assessments;
        this.files = files;
        this.answers = answers;
        this.students = students;
        this.access = access;
    }

    @PostMapping("/api/classrooms/{classId}/assessments")
    public ResponseEntity<AssessmentResponse> create(
            @PathVariable Long classId,
            @Valid @RequestBody AssessmentRequest req,
            Authentication auth
    ) {
        Assessment a = new Assessment();
        a.setSchoolClass(access.ownedClass(classId, auth));
        a.setTitle(req.title());
        a.setDescription(req.description());
        return ResponseEntity.status(HttpStatus.CREATED).body(AssessmentResponse.from(assessments.save(a)));
    }

    @GetMapping("/api/classrooms/{classId}/assessments")
    public List<AssessmentResponse> list(@PathVariable Long classId, Authentication auth) {
        access.ownedClass(classId, auth);
        return assessments.findBySchoolClassIdOrderByIdDesc(classId).stream()
                .map(AssessmentResponse::from)
                .toList();
    }

    @GetMapping("/api/assessments/{id}")
    public AssessmentResponse getOne(@PathVariable Long id, Authentication auth) {
        return AssessmentResponse.from(access.ownedAssessment(id, auth));
    }

    @PutMapping("/api/assessments/{id}")
    public AssessmentResponse update(
            @PathVariable Long id,
            @Valid @RequestBody AssessmentRequest req,
            Authentication auth
    ) {
        Assessment a = access.ownedAssessment(id, auth);
        a.setTitle(req.title());
        a.setDescription(req.description());
        return AssessmentResponse.from(assessments.save(a));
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
            @PathVariable Long id,
            @Valid @RequestBody AssessmentFileRequest req,
            Authentication auth
    ) {
        AssessmentFile f = new AssessmentFile();
        f.setAssessment(access.ownedAssessment(id, auth));
        f.setTitle(req.title());
        f.setFilePath(req.filePath());
        f.setFileType(req.fileType() == null ? AssessmentFileType.other : req.fileType());
        return ResponseEntity.status(HttpStatus.CREATED).body(AssessmentFileResponse.from(files.save(f)));
    }

    @DeleteMapping("/api/assessment-files/{fileId}")
    public ResponseEntity<Void> deleteFile(@PathVariable Long fileId, Authentication auth) {
        AssessmentFile f = files.findById(fileId)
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
            @PathVariable Long id,
            @Valid @RequestBody StudentAnswerRequest req,
            Authentication auth
    ) {
        Assessment a = access.ownedAssessment(id, auth);
        Student student = students.findById(req.studentId())
                .filter(s -> s.getSchoolClass().getId().equals(a.getSchoolClass().getId()))
                .orElseThrow(() -> ApiException.badRequest("Student must belong to the assessment class"));
        StudentAnswer ans = new StudentAnswer();
        ans.setAssessment(a);
        ans.setStudent(student);
        ans.setFilePath(req.filePath());
        return ResponseEntity.status(HttpStatus.CREATED).body(StudentAnswerResponse.from(answers.save(ans)));
    }

    @PatchMapping("/api/student-answers/{answerId}")
    public StudentAnswerResponse review(
            @PathVariable Long answerId,
            @Valid @RequestBody StudentAnswerReviewRequest req,
            Authentication auth
    ) {
        StudentAnswer a = answers.findById(answerId)
                .orElseThrow(() -> ApiException.notFound("Student answer not found"));
        access.ownedAssessment(a.getAssessment().getId(), auth);
        a.setTeacherFeedback(req.teacherFeedback());
        a.setFinalScore(req.finalScore());
        return StudentAnswerResponse.from(answers.save(a));
    }
}