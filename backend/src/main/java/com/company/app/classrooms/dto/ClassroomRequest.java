package com.company.app.classrooms.dto;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ClassroomRequest(
    @JsonAlias("name") @NotBlank @Size(max = 100) String section,
    @NotBlank @Size(max = 100) String subject) {}
