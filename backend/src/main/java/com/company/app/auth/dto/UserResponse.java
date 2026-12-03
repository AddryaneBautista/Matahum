package com.company.app.auth.dto;

public record UserResponse(
    Long id, String firstName, String middleName, String lastName, String email, String role) {}
