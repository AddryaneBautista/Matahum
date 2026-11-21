package com.example.backend.repository;
import com.example.backend.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface StudentRepository extends JpaRepository<Student,Long> { List<Student> findBySchoolClassIdOrderByLastNameAscFirstNameAsc(Long classId); }
