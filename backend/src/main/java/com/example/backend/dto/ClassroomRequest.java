package com.example.backend.dto;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import com.fasterxml.jackson.annotation.JsonAlias;
public record ClassroomRequest(@JsonAlias("name") @NotBlank @Size(max=100) String section,@NotBlank @Size(max=100) String subject) { }
