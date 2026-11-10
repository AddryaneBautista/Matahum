package com.example.backend.controller;

import com.example.backend.dto.ClassroomRequest;
import com.example.backend.dto.ClassroomResponse;
import com.example.backend.entity.Classroom;
import com.example.backend.repository.ClassroomRepository;
import com.example.backend.service.AccessService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/classrooms")
@Transactional
public class ClassroomController {

    private final ClassroomRepository classrooms;
    private final AccessService access;

    public ClassroomController(ClassroomRepository classrooms, AccessService access) {
        this.classrooms = classrooms;
        this.access = access;
    }

    @PostMapping
    public ResponseEntity<ClassroomResponse> create(@Valid @RequestBody ClassroomRequest req,
                                                    Authentication auth) {
        Classroom c = new Classroom();
        c.setName(req.name());
        c.setSubject(req.subject());
        c.setDescription(req.description());
        c.setTeacher(access.currentUser(auth));
        return ResponseEntity.status(HttpStatus.CREATED).body(ClassroomResponse.from(classrooms.save(c)));
    }

    /** The classrooms owned by the logged-in user. */
    @GetMapping
    public List<ClassroomResponse> mine(Authentication auth) {
        return classrooms.findByTeacherId(access.currentUser(auth).getId())
                .stream().map(ClassroomResponse::from).toList();
    }

    @GetMapping("/{id}")
    public ClassroomResponse getOne(@PathVariable Long id, Authentication auth) {
        return ClassroomResponse.from(access.ownedClassroom(id, auth));
    }

    @PutMapping("/{id}")
    public ClassroomResponse update(@PathVariable Long id, @Valid @RequestBody ClassroomRequest req,
                                    Authentication auth) {
        Classroom c = access.ownedClassroom(id, auth);
        c.setName(req.name());
        c.setSubject(req.subject());
        c.setDescription(req.description());
        return ClassroomResponse.from(classrooms.save(c));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        classrooms.delete(access.ownedClassroom(id, auth));
        return ResponseEntity.noContent().build();
    }
}
