package com.company.app.classrooms.controller;

import com.company.app.classrooms.dto.ClassroomRequest;
import com.company.app.classrooms.dto.ClassroomResponse;
import com.company.app.classrooms.dto.StudentRequest;
import com.company.app.classrooms.dto.StudentResponse;
import com.company.app.classrooms.entity.Student;
import com.company.app.classrooms.entity.TeacherClass;
import com.company.app.common.exceptions.ApiException;
import com.company.app.classrooms.repository.StudentRepository;
import com.company.app.classrooms.repository.TeacherClassRepository;
import com.company.app.common.AccessService;
import jakarta.validation.Valid;
import java.security.SecureRandom;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/classrooms")
@Transactional
public class ClassroomController {

  private static final String CLASS_CODE_ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789";
  private static final SecureRandom RANDOM = new SecureRandom();

  private final TeacherClassRepository classes;
  private final StudentRepository students;
  private final AccessService access;

  public ClassroomController(
      TeacherClassRepository classes, StudentRepository students, AccessService access) {
    this.classes = classes;
    this.students = students;
    this.access = access;
  }

  @PostMapping
  public ResponseEntity<ClassroomResponse> create(
      @Valid @RequestBody ClassroomRequest req, Authentication auth) {
    TeacherClass c = new TeacherClass();
    c.setSection(req.section());
    c.setSubject(req.subject());
    c.setClassCode(generateClassCode());
    c.setTeacher(access.currentTeacher(auth));
    return ResponseEntity.status(HttpStatus.CREATED).body(ClassroomResponse.from(classes.save(c)));
  }

  @GetMapping
  public List<ClassroomResponse> mine(Authentication auth) {
    return classes.findByTeacherIdOrderBySectionAsc(access.currentTeacher(auth).getId()).stream()
        .map(ClassroomResponse::from)
        .toList();
  }

  @GetMapping("/{id}")
  public ClassroomResponse getOne(@PathVariable String id, Authentication auth) {
    return ClassroomResponse.from(access.ownedClass(id, auth));
  }

  @PutMapping("/{id}")
  public ClassroomResponse update(
      @PathVariable String id, @Valid @RequestBody ClassroomRequest req, Authentication auth) {
    TeacherClass c = access.ownedClass(id, auth);
    c.setSection(req.section());
    c.setSubject(req.subject());
    return ClassroomResponse.from(classes.save(c));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable String id, Authentication auth) {
    classes.delete(access.ownedClass(id, auth));
    return ResponseEntity.noContent().build();
  }

  @GetMapping("/{id}/students")
  public List<StudentResponse> students(@PathVariable String id, Authentication auth) {
    TeacherClass c = access.ownedClass(id, auth);
    return c.getStudents().stream().map(StudentResponse::from).toList();
  }

  @PostMapping("/{id}/students")
  public ResponseEntity<StudentResponse> addStudent(
      @PathVariable String id, @Valid @RequestBody StudentRequest req, Authentication auth) {
    Student s = new Student();
    s.setFirstName(req.firstName());
    s.setMiddleName(req.middleName());
    s.setLastName(req.lastName());
    s.setTeacherClass(access.ownedClass(id, auth));
    return ResponseEntity.status(HttpStatus.CREATED).body(StudentResponse.from(students.save(s)));
  }

  @PutMapping("/{classId}/students/{studentId}")
  public StudentResponse updateStudent(
      @PathVariable String classId,
      @PathVariable Long studentId,
      @Valid @RequestBody StudentRequest req,
      Authentication auth) {
    TeacherClass classroom = access.ownedClass(classId, auth);
    Student s =
        students
            .findById(studentId)
            .filter(x -> x.getTeacherClass().getId().equals(classroom.getId()))
            .orElseThrow(() -> ApiException.notFound("Student not found"));
    s.setFirstName(req.firstName());
    s.setMiddleName(req.middleName());
    s.setLastName(req.lastName());
    return StudentResponse.from(students.save(s));
  }

  @DeleteMapping("/{classId}/students/{studentId}")
  public ResponseEntity<Void> deleteStudent(
      @PathVariable String classId, @PathVariable Long studentId, Authentication auth) {
    TeacherClass classroom = access.ownedClass(classId, auth);
    Student s =
        students
            .findById(studentId)
            .filter(x -> x.getTeacherClass().getId().equals(classroom.getId()))
            .orElseThrow(() -> ApiException.notFound("Student not found"));
    students.delete(s);
    return ResponseEntity.noContent().build();
  }

  private String generateClassCode() {
    String classCode;
    do {
      classCode = randomCodePart() + "-" + randomCodePart();
    } while (classes.existsByClassCode(classCode));
    return classCode;
  }

  private String randomCodePart() {
    StringBuilder part = new StringBuilder(6);
    for (int i = 0; i < 6; i++) {
      part.append(CLASS_CODE_ALPHABET.charAt(RANDOM.nextInt(CLASS_CODE_ALPHABET.length())));
    }
    return part.toString();
  }
}
