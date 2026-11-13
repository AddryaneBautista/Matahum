package com.example.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.dto.UserResponse;
import com.example.backend.entity.User;
import com.example.backend.exception.ApiException;
import com.example.backend.repository.ClassroomRepository;
import com.example.backend.repository.UserRepository;
import com.example.backend.service.AccessService;

@RestController
@RequestMapping("/api/users")
@Transactional
public class UserController {

    private final UserRepository users;
    private final ClassroomRepository classrooms;
    private final AccessService access;

    public UserController(UserRepository users, ClassroomRepository classrooms, AccessService access) {
        this.users = users;
        this.classrooms = classrooms;
        this.access = access;
    }

    /** View a user. Only your own ID is allowed. */
    @GetMapping("/{id}")
    public UserResponse getOne(@PathVariable Long id, Authentication auth) {
        User current = access.currentUser(auth);
        requireSelf(id, current);
        return UserResponse.from(current);
    }

    /** Delete a user and everything they own. Only your own ID is allowed. */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        User current = access.currentUser(auth);
        requireSelf(id, current);
        // Classrooms point to the user, so delete them first.
        // This also removes their materials, assessments and questions.
        classrooms.deleteAll(classrooms.findByTeacherId(current.getId()));
        users.delete(current);
        return ResponseEntity.noContent().build();
    }

    private void requireSelf(Long id, User current) {
        if (!current.getId().equals(id)) {
            throw ApiException.forbidden("You can only manage your own account");
        }
    }
}