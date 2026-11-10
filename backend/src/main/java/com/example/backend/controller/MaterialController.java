package com.example.backend.controller;

import com.example.backend.dto.MaterialRequest;
import com.example.backend.dto.MaterialResponse;
import com.example.backend.entity.Classroom;
import com.example.backend.entity.Material;
import com.example.backend.exception.ApiException;
import com.example.backend.repository.MaterialRepository;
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
public class MaterialController {

    private final MaterialRepository materials;
    private final AccessService access;

    public MaterialController(MaterialRepository materials, AccessService access) {
        this.materials = materials;
        this.access = access;
    }

    @PostMapping("/api/classrooms/{classroomId}/materials")
    public ResponseEntity<MaterialResponse> create(@PathVariable Long classroomId,
                                                   @Valid @RequestBody MaterialRequest req,
                                                   Authentication auth) {
        Classroom c = access.ownedClassroom(classroomId, auth);
        Material m = new Material();
        m.setClassroom(c);
        m.setTitle(req.title());
        m.setDescription(req.description());
        m.setFileUrl(req.fileUrl());
        return ResponseEntity.status(HttpStatus.CREATED).body(MaterialResponse.from(materials.save(m)));
    }

    @GetMapping("/api/classrooms/{classroomId}/materials")
    public List<MaterialResponse> list(@PathVariable Long classroomId, Authentication auth) {
        access.ownedClassroom(classroomId, auth);
        return materials.findByClassroomIdOrderByCreatedAtDesc(classroomId)
                .stream().map(MaterialResponse::from).toList();
    }

    @PutMapping("/api/materials/{id}")
    public MaterialResponse update(@PathVariable Long id, @Valid @RequestBody MaterialRequest req,
                                   Authentication auth) {
        Material m = owned(id, auth);
        m.setTitle(req.title());
        m.setDescription(req.description());
        m.setFileUrl(req.fileUrl());
        return MaterialResponse.from(materials.save(m));
    }

    @DeleteMapping("/api/materials/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        materials.delete(owned(id, auth));
        return ResponseEntity.noContent().build();
    }

    private Material owned(Long id, Authentication auth) {
        Material m = materials.findById(id).orElseThrow(() -> ApiException.notFound("Material not found"));
        access.requireOwner(m.getClassroom(), access.currentUser(auth));
        return m;
    }
}
