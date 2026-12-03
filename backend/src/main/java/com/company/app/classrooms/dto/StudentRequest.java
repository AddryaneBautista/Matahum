package com.company.app.classrooms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record StudentRequest(
    @NotBlank @Size(max = 50) String firstName,
    @Size(max = 50) String middleName,
    @NotBlank @Size(max = 50) String lastName) {}
