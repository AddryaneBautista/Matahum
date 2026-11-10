package com.example.backend.dto;

import com.example.backend.entity.User;

public record UserResponse(Long id, String firstName, String lastName, String email) {
    public static UserResponse from(User u) {
        return new UserResponse(u.getId(), u.getFirstName(), u.getLastName(), u.getEmail());
    }
}
