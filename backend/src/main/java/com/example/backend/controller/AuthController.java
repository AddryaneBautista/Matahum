package com.example.backend.controller;

import com.example.backend.dto.AuthResponse;
import com.example.backend.dto.LoginRequest;
import com.example.backend.dto.RegisterRequest;
import com.example.backend.dto.UserResponse;
import com.example.backend.entity.User;
import com.example.backend.repository.UserRepository;
import com.example.backend.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(UserRepository repository,
                          PasswordEncoder passwordEncoder,
                          JwtService jwtService) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<Object> register(@Valid @RequestBody RegisterRequest req) {
        if (repository.existsByEmail(req.email())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).<Object>body("Email already in use");
        }
        User user = new User();
        user.setFirstName(req.firstName());
        user.setLastName(req.lastName());
        user.setEmail(req.email());
        user.setPassword(passwordEncoder.encode(req.password()));
        User saved = repository.save(user);

        String token = jwtService.generateToken(saved);
        return ResponseEntity.status(HttpStatus.CREATED)
            .<Object>body(new AuthResponse(token, UserResponse.from(saved)));
    }

    @PostMapping("/login")
        public ResponseEntity<Object> login(@Valid @RequestBody LoginRequest req) {
        return repository.findByEmail(req.email())
                .filter(u -> passwordEncoder.matches(req.password(), u.getPassword()))
            .<ResponseEntity<Object>>map(u -> ResponseEntity.<Object>ok(
                        new AuthResponse(jwtService.generateToken(u), UserResponse.from(u))))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .<Object>body("Invalid email or password"));
    }

    // Protected: returns the currently logged-in user
    @GetMapping("/me")
    public ResponseEntity<Object> me(Authentication authentication) {
        return repository.findByEmail(authentication.getName())
                .<ResponseEntity<Object>>map(u -> ResponseEntity.<Object>ok(UserResponse.from(u)))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }
}