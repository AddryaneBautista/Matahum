package com.company.app.common;

import com.company.app.assessments.entity.Assessment;
import com.company.app.auth.entity.Teacher;
import com.company.app.classrooms.entity.TeacherClass;
import com.company.app.common.exceptions.ApiException;
import com.company.app.assessments.repository.AssessmentRepository;
import com.company.app.classrooms.repository.TeacherClassRepository;
import com.company.app.auth.repository.TeacherRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class AccessService {

  private final TeacherRepository teachers;
  private final TeacherClassRepository classes;
  private final AssessmentRepository assessments;

  public AccessService(
      TeacherRepository teachers,
      TeacherClassRepository classes,
      AssessmentRepository assessments) {
    this.teachers = teachers;
    this.classes = classes;
    this.assessments = assessments;
  }

  public Teacher currentTeacher(Authentication auth) {
    if (auth == null || auth.getName() == null) {
      throw ApiException.unauthorized("Authentication required");
    }
    return teachers
        .findByEmail(auth.getName())
        .orElseThrow(() -> ApiException.unauthorized("Teacher account no longer exists"));
  }

  public TeacherClass findClass(Long id) {
    return classes.findById(id).orElseThrow(() -> ApiException.notFound("Class not found"));
  }

  public TeacherClass findClass(String classReference) {
    var classroom = classes.findByClassCode(classReference);
    if (classroom.isPresent()) {
      return classroom.get();
    }

    try {
      return findClass(Long.valueOf(classReference));
    } catch (NumberFormatException e) {
      throw ApiException.notFound("Class not found");
    }
  }

  public void requireOwner(TeacherClass classroom, Teacher teacher) {
    if (!classroom.getTeacher().getId().equals(teacher.getId())) {
      throw ApiException.forbidden("You do not own this class");
    }
  }

  public TeacherClass ownedClass(Long id, Authentication auth) {
    var t = currentTeacher(auth);
    var c = findClass(id);
    requireOwner(c, t);
    return c;
  }

  public TeacherClass ownedClass(String classReference, Authentication auth) {
    var t = currentTeacher(auth);
    var c = findClass(classReference);
    requireOwner(c, t);
    return c;
  }

  public Assessment findAssessment(Long id) {
    return assessments
        .findById(id)
        .orElseThrow(() -> ApiException.notFound("Assessment not found"));
  }

  public Assessment ownedAssessment(Long id, Authentication auth) {
    var a = findAssessment(id);
    requireOwner(a.getTeacherClass(), currentTeacher(auth));
    return a;
  }
}
