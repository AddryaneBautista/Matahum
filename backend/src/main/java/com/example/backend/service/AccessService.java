package com.example.backend.service;

import com.example.backend.entity.Assessment;
import com.example.backend.entity.Classroom;
import com.example.backend.entity.User;
import com.example.backend.exception.ApiException;
import com.example.backend.repository.AssessmentRepository;
import com.example.backend.repository.ClassroomRepository;
import com.example.backend.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

/** Answers "who is calling?" and "do they own this?" for all controllers. */
@Service
public class AccessService {

    private final UserRepository users;
    private final ClassroomRepository classrooms;
    private final AssessmentRepository assessments;

    public AccessService(UserRepository users, ClassroomRepository classrooms,
                         AssessmentRepository assessments) {
        this.users = users;
        this.classrooms = classrooms;
        this.assessments = assessments;
    }

    public User currentUser(Authentication auth) {
        return users.findByEmail(auth.getName())
                .orElseThrow(() -> ApiException.unauthorized("User no longer exists"));
    }

    public Classroom findClassroom(Long id) {
        return classrooms.findById(id).orElseThrow(() -> ApiException.notFound("Classroom not found"));
    }

    public void requireOwner(Classroom classroom, User user) {
        if (!classroom.getTeacher().getId().equals(user.getId())) {
            throw ApiException.forbidden("You do not own this classroom");
        }
    }

    /** The classroom, only if the logged-in user owns it. */
    public Classroom ownedClassroom(Long id, Authentication auth) {
        User user = currentUser(auth);
        Classroom c = findClassroom(id);
        requireOwner(c, user);
        return c;
    }

    public Assessment findAssessment(Long id) {
        return assessments.findById(id).orElseThrow(() -> ApiException.notFound("Assessment not found"));
    }

    /** The assessment, only if the logged-in user owns its classroom. */
    public Assessment ownedAssessment(Long id, Authentication auth) {
        Assessment a = findAssessment(id);
        requireOwner(a.getClassroom(), currentUser(auth));
        return a;
    }
}
