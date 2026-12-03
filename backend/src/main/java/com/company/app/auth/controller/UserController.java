package com.company.app.auth.controller;

import com.company.app.auth.dto.UserResponse;
import com.company.app.auth.entity.Teacher;
import com.company.app.common.exceptions.ApiException;
import com.company.app.auth.repository.TeacherRepository;
import com.company.app.common.AccessService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@Transactional
public class UserController {

  private final TeacherRepository teachers;
  private final AccessService access;

  public UserController(TeacherRepository teachers, AccessService access) {
    this.teachers = teachers;
    this.access = access;
  }

  @GetMapping("/{id}")
  public UserResponse getOne(@PathVariable Long id, Authentication auth) {
    Teacher t = access.currentTeacher(auth);
    requireSelf(id, t);
    return response(t);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
    Teacher t = access.currentTeacher(auth);
    requireSelf(id, t);
    teachers.delete(t);
    return ResponseEntity.noContent().build();
  }

  private void requireSelf(Long id, Teacher t) {
    if (!t.getId().equals(id)) {
      throw ApiException.forbidden("You can only manage your own account");
    }
  }

  private UserResponse response(Teacher t) {
    return new UserResponse(
        t.getId(), t.getFirstName(), t.getMiddleName(), t.getLastName(), t.getEmail(), "TEACHER");
  }
}
