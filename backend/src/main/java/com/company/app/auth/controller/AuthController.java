package com.company.app.auth.controller;

import com.company.app.auth.dto.AuthResponse;
import com.company.app.auth.dto.LoginRequest;
import com.company.app.auth.dto.ProfileRequest;
import com.company.app.auth.dto.RegisterRequest;
import com.company.app.auth.dto.UserResponse;
import com.company.app.auth.entity.Teacher;
import com.company.app.common.exceptions.ApiException;
import com.company.app.auth.repository.TeacherRepository;
import com.company.app.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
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

@RestController
@RequestMapping("/api/auth")
public class AuthController {

  private final TeacherRepository teachers;
  private final PasswordEncoder passwords;
  private final JwtService jwt;
  private final boolean secureCookie;

  public AuthController(
      TeacherRepository teachers,
      PasswordEncoder passwords,
      JwtService jwt,
      @Value("${cookie.secure:false}") boolean secureCookie) {
    this.teachers = teachers;
    this.passwords = passwords;
    this.jwt = jwt;
    this.secureCookie = secureCookie;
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
    return withSessionCookie(
        HttpStatus.CREATED, jwt.generateToken(t), new AuthResponse(response(t)));
  }

  @PostMapping("/login")
  public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest req) {
    Teacher t =
        teachers
            .findByEmail(req.email())
            .filter(x -> passwords.matches(req.password(), x.getPasswordHash()))
            .orElseThrow(() -> ApiException.unauthorized("Invalid email or password"));
    return withSessionCookie(HttpStatus.OK, jwt.generateToken(t), new AuthResponse(response(t)));
  }

  @PostMapping("/logout")
  public ResponseEntity<Void> logout() {
    ResponseCookie cookie =
        ResponseCookie.from("AUTH_TOKEN", "")
            .httpOnly(true)
            .secure(secureCookie)
            .sameSite("Strict")
            .path("/")
            .maxAge(0)
            .build();
    return ResponseEntity.noContent().header("Set-Cookie", cookie.toString()).build();
  }

  @GetMapping("/me")
  public UserResponse me(Authentication auth) {
    return teachers
        .findByEmail(auth.getName())
        .map(this::response)
        .orElseThrow(() -> ApiException.notFound("Teacher not found"));
  }

  @PutMapping("/me")
  @Transactional
  public ResponseEntity<AuthResponse> updateMe(
      @Valid @RequestBody ProfileRequest req, Authentication auth) {
    Teacher t =
        teachers
            .findByEmail(auth.getName())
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
    return withSessionCookie(HttpStatus.OK, jwt.generateToken(t), new AuthResponse(response(t)));
  }

  @DeleteMapping("/me")
  @Transactional
  public ResponseEntity<Void> deleteMe(Authentication auth) {
    Teacher t =
        teachers
            .findByEmail(auth.getName())
            .orElseThrow(() -> ApiException.notFound("Teacher not found"));
    teachers.delete(t);
    return ResponseEntity.noContent().build();
  }

  private UserResponse response(Teacher t) {
    return new UserResponse(
        t.getId(), t.getFirstName(), t.getMiddleName(), t.getLastName(), t.getEmail(), "TEACHER");
  }

  private ResponseEntity<AuthResponse> withSessionCookie(
      HttpStatus status, String token, AuthResponse body) {
    ResponseCookie cookie =
        ResponseCookie.from("AUTH_TOKEN", token)
            .httpOnly(true)
            .secure(secureCookie)
            .sameSite("Strict")
            .path("/")
            .maxAge(java.time.Duration.ofMillis(
                jwt.getExpirationMs()))
            .build();
    return ResponseEntity.status(status).header("Set-Cookie", cookie.toString()).body(body);
  }
}
