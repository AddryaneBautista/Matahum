package com.example.backend.service;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.example.backend.entity.Assessment;
import com.example.backend.entity.SchoolClass;
import com.example.backend.entity.Teacher;
import com.example.backend.exception.ApiException;
import com.example.backend.repository.AssessmentRepository;
import com.example.backend.repository.SchoolClassRepository;
import com.example.backend.repository.TeacherRepository;

@Service
public class AccessService {

    private final TeacherRepository teachers;
    private final SchoolClassRepository classes;
    private final AssessmentRepository assessments;

    public AccessService(
            TeacherRepository teachers,
            SchoolClassRepository classes,
            AssessmentRepository assessments
    ) {
        this.teachers = teachers;
        this.classes = classes;
        this.assessments = assessments;
    }

    public Teacher currentTeacher(Authentication auth) {
        if (auth == null || auth.getName() == null) {
            throw ApiException.unauthorized("Authentication required");
        }
        return teachers.findByEmail(auth.getName())
                .orElseThrow(() -> ApiException.unauthorized("Teacher account no longer exists"));
    }

    public SchoolClass findClass(Long id) {
        return classes.findById(id)
                .orElseThrow(() -> ApiException.notFound("Class not found"));
    }

    public void requireOwner(SchoolClass schoolClass, Teacher teacher) {
        if (!schoolClass.getTeacher().getId().equals(teacher.getId())) {
            throw ApiException.forbidden("You do not own this class");
        }
    }

    public SchoolClass ownedClass(Long id, Authentication auth) {
        var t = currentTeacher(auth);
        var c = findClass(id);
        requireOwner(c, t);
        return c;
    }

    public Assessment findAssessment(Long id) {
        return assessments.findById(id)
                .orElseThrow(() -> ApiException.notFound("Assessment not found"));
    }

    public Assessment ownedAssessment(Long id, Authentication auth) {
        var a = findAssessment(id);
        requireOwner(a.getSchoolClass(), currentTeacher(auth));
        return a;
    }
}