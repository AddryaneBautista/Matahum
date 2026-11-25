package com.example.backend.dto;

public record UserResponse(
    Long id, String firstName, String middleName, String lastName, String email, String role) {}
