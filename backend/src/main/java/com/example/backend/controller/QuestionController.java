package com.example.backend.controller;

import com.example.backend.dto.QuestionRequest;
import com.example.backend.dto.QuestionResponse;
import com.example.backend.entity.Assessment;
import com.example.backend.entity.Question;
import com.example.backend.exception.ApiException;
import com.example.backend.repository.QuestionRepository;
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
public class QuestionController {

    private final QuestionRepository questions;
    private final AccessService access;

    public QuestionController(QuestionRepository questions, AccessService access) {
        this.questions = questions;
        this.access = access;
    }

    @GetMapping("/api/assessments/{assessmentId}/questions")
    public List<QuestionResponse> list(@PathVariable Long assessmentId, Authentication auth) {
        Assessment a = access.ownedAssessment(assessmentId, auth);
        return a.getQuestions().stream().map(QuestionResponse::from).toList();
    }

    @PostMapping("/api/assessments/{assessmentId}/questions")
    public ResponseEntity<QuestionResponse> create(@PathVariable Long assessmentId,
                                                   @Valid @RequestBody QuestionRequest req,
                                                   Authentication auth) {
        Assessment a = access.ownedAssessment(assessmentId, auth);
        Question q = new Question();
        q.setAssessment(a);
        apply(q, req);
        return ResponseEntity.status(HttpStatus.CREATED).body(QuestionResponse.from(questions.save(q)));
    }

    @PutMapping("/api/questions/{id}")
    public QuestionResponse update(@PathVariable Long id, @Valid @RequestBody QuestionRequest req,
                                   Authentication auth) {
        Question q = owned(id, auth);
        apply(q, req);
        return QuestionResponse.from(questions.save(q));
    }

    @DeleteMapping("/api/questions/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        Question q = owned(id, auth);
        q.getAssessment().getQuestions().remove(q);   // orphanRemoval deletes the row
        return ResponseEntity.noContent().build();
    }

    private Question owned(Long id, Authentication auth) {
        Question q = questions.findById(id).orElseThrow(() -> ApiException.notFound("Question not found"));
        access.requireOwner(q.getAssessment().getClassroom(), access.currentUser(auth));
        return q;
    }

    /** Validates the request against the question type and copies it onto the entity. */
    private void apply(Question q, QuestionRequest r) {
        String correct = r.correctAnswer().trim();
        q.setText(r.text().trim());
        q.setType(r.type());
        if (r.points() == null) {
            q.setPoints(1);
        } else {
            q.setPoints(r.points());
        }

        switch (r.type()) {
            case MULTIPLE_CHOICE -> {
                List<String> opts = r.options() == null ? List.of() : r.options().stream()
                        .map(String::trim).filter(s -> !s.isEmpty()).toList();
                if (opts.size() < 2) {
                    throw ApiException.badRequest("Multiple choice needs at least 2 options");
                }
                if (opts.stream().noneMatch(o -> o.equalsIgnoreCase(correct))) {
                    throw ApiException.badRequest("correctAnswer must match one of the options");
                }
                q.getOptions().clear();
                q.getOptions().addAll(opts);
                q.setCorrectAnswer(correct);
            }
            case TRUE_FALSE -> {
                if (!correct.equalsIgnoreCase("true") && !correct.equalsIgnoreCase("false")) {
                    throw ApiException.badRequest("correctAnswer must be True or False");
                }
                q.getOptions().clear();
                q.getOptions().addAll(List.of("True", "False"));
                q.setCorrectAnswer(correct.equalsIgnoreCase("true") ? "True" : "False");
            }
            case SHORT_ANSWER -> {
                q.getOptions().clear();
                q.setCorrectAnswer(correct);
            }
        }
    }
}
