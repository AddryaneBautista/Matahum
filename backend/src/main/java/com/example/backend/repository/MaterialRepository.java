package com.example.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.entity.Material;

public interface MaterialRepository extends JpaRepository<Material, Long> {
    List<Material> findByClassroomIdOrderByCreatedAtDesc(Long classroomId);
}
