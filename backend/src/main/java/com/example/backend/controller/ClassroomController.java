package com.example.backend.controller;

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

import com.example.backend.dto.ClassroomRequest;
import com.example.backend.dto.ClassroomResponse;
import com.example.backend.dto.StudentRequest;
import com.example.backend.dto.StudentResponse;
import com.example.backend.entity.SchoolClass;
import com.example.backend.entity.Student;
import com.example.backend.exception.ApiException;
import com.example.backend.repository.SchoolClassRepository;
import com.example.backend.service.AccessService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/classrooms")
@Transactional
public class ClassroomController {

    private final SchoolClassRepository classes;
    private final com.example.backend.repository.StudentRepository students;
    private final AccessService access;

    public ClassroomController(
            SchoolClassRepository classes,
            com.example.backend.repository.StudentRepository students,
            AccessService access
    ) {
        this.classes = classes;
        this.students = students;
        this.access = access;
    }

    @PostMapping
    public ResponseEntity<ClassroomResponse> create(@Valid @RequestBody ClassroomRequest req, Authentication auth) {
        SchoolClass c = new SchoolClass();
        c.setSection(req.section());
        c.setSubject(req.subject());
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
    public ClassroomResponse getOne(@PathVariable Long id, Authentication auth) {
        return ClassroomResponse.from(access.ownedClass(id, auth));
    }

    @PutMapping("/{id}")
    public ClassroomResponse update(@PathVariable Long id, @Valid @RequestBody ClassroomRequest req, Authentication auth) {
        SchoolClass c = access.ownedClass(id, auth);
        c.setSection(req.section());
        c.setSubject(req.subject());
        return ClassroomResponse.from(classes.save(c));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        classes.delete(access.ownedClass(id, auth));
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/students")
    public List<StudentResponse> students(@PathVariable Long id, Authentication auth) {
        SchoolClass c = access.ownedClass(id, auth);
        return c.getStudents().stream()
                .map(StudentResponse::from)
                .toList();
    }

    @PostMapping("/{id}/students")
    public ResponseEntity<StudentResponse> addStudent(
            @PathVariable Long id,
            @Valid @RequestBody StudentRequest req,
            Authentication auth
    ) {
        Student s = new Student();
        s.setFirstName(req.firstName());
        s.setMiddleName(req.middleName());
        s.setLastName(req.lastName());
        s.setSchoolClass(access.ownedClass(id, auth));
        return ResponseEntity.status(HttpStatus.CREATED).body(StudentResponse.from(students.save(s)));
    }

    @PutMapping("/{classId}/students/{studentId}")
    public StudentResponse updateStudent(
            @PathVariable Long classId,
            @PathVariable Long studentId,
            @Valid @RequestBody StudentRequest req,
            Authentication auth
    ) {
        access.ownedClass(classId, auth);
        Student s = students.findById(studentId)
                .filter(x -> x.getSchoolClass().getId().equals(classId))
                .orElseThrow(() -> ApiException.notFound("Student not found"));
        s.setFirstName(req.firstName());
        s.setMiddleName(req.middleName());
        s.setLastName(req.lastName());
        return StudentResponse.from(students.save(s));
    }

    @DeleteMapping("/{classId}/students/{studentId}")
    public ResponseEntity<Void> deleteStudent(
            @PathVariable Long classId,
            @PathVariable Long studentId,
            Authentication auth
    ) {
        access.ownedClass(classId, auth);
        Student s = students.findById(studentId)
                .filter(x -> x.getSchoolClass().getId().equals(classId))
                .orElseThrow(() -> ApiException.notFound("Student not found"));
        students.delete(s);
        return ResponseEntity.noContent().build();
    }
}