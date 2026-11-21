package com.example.backend.repository;
import com.example.backend.entity.SchoolClass;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface SchoolClassRepository extends JpaRepository<SchoolClass,Long> { List<SchoolClass> findByTeacherIdOrderBySectionAsc(Long teacherId); }
