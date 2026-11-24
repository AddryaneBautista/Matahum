package com.example.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.dto.AuthResponse;
import com.example.backend.dto.LoginRequest;
import com.example.backend.dto.ProfileRequest;
import com.example.backend.dto.RegisterRequest;
import com.example.backend.dto.UserResponse;
import com.example.backend.entity.Teacher;
import com.example.backend.exception.ApiException;
import com.example.backend.repository.TeacherRepository;
import com.example.backend.security.JwtService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final TeacherRepository teachers;
    private final PasswordEncoder passwords;
    private final JwtService jwt;

    public AuthController(TeacherRepository teachers, PasswordEncoder passwords, JwtService jwt) {
        this.teachers = teachers;
        this.passwords = passwords;
        this.jwt = jwt;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest req) {
        if (teachers.existsByEmail(req.email())) {
            throw ApiException.conflict("Email already in use");
        }
        Teacher t = new Teacher();
        t.setFirstName(req.firstName());
        t.setMiddleName(req.middleName());
        t.setLastName(req.lastName());
        t.setEmail(req.email());
        t.setPasswordHash(passwords.encode(req.password()));
        t = teachers.save(t);
        return ResponseEntity.status(HttpStatus.CREATED).body(new AuthResponse(jwt.generateToken(t), response(t)));
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest req) {
        Teacher t = teachers.findByEmail(req.email())
                .filter(x -> passwords.matches(req.password(), x.getPasswordHash()))
                .orElseThrow(() -> ApiException.unauthorized("Invalid email or password"));
        return new AuthResponse(jwt.generateToken(t), response(t));
    }

    @GetMapping("/me")
    public UserResponse me(Authentication auth) {
        return teachers.findByEmail(auth.getName())
                .map(this::response)
                .orElseThrow(() -> ApiException.notFound("Teacher not found"));
    }

    @PutMapping("/me")
    @Transactional
    public AuthResponse updateMe(@Valid @RequestBody ProfileRequest req, Authentication auth) {
        Teacher t = teachers.findByEmail(auth.getName())
                .orElseThrow(() -> ApiException.notFound("Teacher not found"));
        if (!t.getEmail().equalsIgnoreCase(req.email()) && teachers.existsByEmail(req.email())) {
            throw ApiException.conflict("Email already in use");
        }
        t.setFirstName(req.firstName());
        t.setMiddleName(req.middleName());
        t.setLastName(req.lastName());
        t.setEmail(req.email());
        t = teachers.save(t);
        // the JWT subject is the email, so a changed email needs a fresh token
        return new AuthResponse(jwt.generateToken(t), response(t));
    }

    @DeleteMapping("/me")
    @Transactional
    public ResponseEntity<Void> deleteMe(Authentication auth) {
        Teacher t = teachers.findByEmail(auth.getName())
                .orElseThrow(() -> ApiException.notFound("Teacher not found"));
        teachers.delete(t);
        return ResponseEntity.noContent().build();
    }

    private UserResponse response(Teacher t) {
        return new UserResponse(
                t.getId(),
                t.getFirstName(),
                t.getMiddleName(),
                t.getLastName(),
                t.getEmail(),
                "TEACHER"
        );
    }
}