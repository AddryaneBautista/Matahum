package com.example.backend.controller;

import com.example.backend.dto.AssessmentRequest;
import com.example.backend.dto.AssessmentResponse;
import com.example.backend.entity.Assessment;
import com.example.backend.entity.Classroom;
import com.example.backend.exception.ApiException;
import com.example.backend.repository.AssessmentRepository;
import com.example.backend.service.AccessService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Transactional
public class AssessmentController {

    private final AssessmentRepository assessments;
    private final AccessService access;

    public AssessmentController(AssessmentRepository assessments, AccessService access) {
        this.assessments = assessments;
        this.access = access;
    }

    @PostMapping("/api/classrooms/{classroomId}/assessments")
    public ResponseEntity<AssessmentResponse> create(@PathVariable Long classroomId,
                                                     @Valid @RequestBody AssessmentRequest req,
                                                     Authentication auth) {
        Classroom c = access.ownedClassroom(classroomId, auth);
        Assessment a = new Assessment();
        a.setClassroom(c);
        a.setTitle(req.title());
        a.setDescription(req.description());
        a.setDueDate(req.dueDate());
        return ResponseEntity.status(HttpStatus.CREATED).body(AssessmentResponse.from(assessments.save(a)));
    }

    @GetMapping("/api/classrooms/{classroomId}/assessments")
    public List<AssessmentResponse> list(@PathVariable Long classroomId, Authentication auth) {
        access.ownedClassroom(classroomId, auth);
        return assessments.findByClassroomIdOrderByCreatedAtDesc(classroomId)
                .stream().map(AssessmentResponse::from).toList();
    }

    @GetMapping("/api/assessments/{id}")
    public AssessmentResponse getOne(@PathVariable Long id, Authentication auth) {
        return AssessmentResponse.from(access.ownedAssessment(id, auth));
    }

    @PutMapping("/api/assessments/{id}")
    public AssessmentResponse update(@PathVariable Long id, @Valid @RequestBody AssessmentRequest req,
                                     Authentication auth) {
        Assessment a = access.ownedAssessment(id, auth);
        a.setTitle(req.title());
        a.setDescription(req.description());
        a.setDueDate(req.dueDate());
        return AssessmentResponse.from(assessments.save(a));
    }

    /** PATCH /api/assessments/{id}/publish?value=true (or false to unpublish) */
    @PatchMapping("/api/assessments/{id}/publish")
    public AssessmentResponse publish(@PathVariable Long id,
                                      @RequestParam(defaultValue = "true") boolean value,
                                      Authentication auth) {
        Assessment a = access.ownedAssessment(id, auth);
        if (value && a.getQuestions().isEmpty()) {
            throw ApiException.badRequest("Add at least one question before publishing");
        }
        a.setPublished(value);
        return AssessmentResponse.from(assessments.save(a));
    }

    @DeleteMapping("/api/assessments/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        assessments.delete(access.ownedAssessment(id, auth));
        return ResponseEntity.noContent().build();
    }
}
