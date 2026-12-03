package com.company.app.common.exceptions;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.HttpMediaTypeNotSupportedException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.resource.NoResourceFoundException;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DataIntegrityViolationException;

@RestControllerAdvice
public class GlobalExceptionHandler {

  @ExceptionHandler(ApiException.class)
  public ResponseEntity<Map<String, Object>> handleApi(ApiException ex) {
    return build(ex.getStatus(), ex.getMessage(), null, ex.getStatus().name());
  }

  @ExceptionHandler(MethodArgumentNotValidException.class)
  public ResponseEntity<Map<String, Object>> handleValidation(MethodArgumentNotValidException ex) {
    Map<String, String> errors = new LinkedHashMap<>();
    ex.getBindingResult()
        .getFieldErrors()
        .forEach(e -> errors.putIfAbsent(e.getField(), e.getDefaultMessage()));
    return build(HttpStatus.BAD_REQUEST, "Validation failed", errors, "VALIDATION_FAILED");
  }

  @ExceptionHandler(HttpMessageNotReadableException.class)
  public ResponseEntity<Map<String, Object>> handleUnreadable(HttpMessageNotReadableException ex) {
    return build(HttpStatus.BAD_REQUEST, "Malformed or invalid JSON request body", null, "MALFORMED_JSON");
  }

  @ExceptionHandler(NoResourceFoundException.class)
  public ResponseEntity<Map<String, Object>> handleNotFound(NoResourceFoundException ex) {
    return build(HttpStatus.NOT_FOUND, "Resource not found", null, "NOT_FOUND");
  }

  @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
  public ResponseEntity<Map<String, Object>> handleMethodNotAllowed(
      HttpRequestMethodNotSupportedException ex) {
    return build(
        HttpStatus.METHOD_NOT_ALLOWED, "HTTP method not allowed", null, "METHOD_NOT_ALLOWED");
  }

  @ExceptionHandler(HttpMediaTypeNotSupportedException.class)
  public ResponseEntity<Map<String, Object>> handleUnsupportedMedia(
      HttpMediaTypeNotSupportedException ex) {
    return build(
        HttpStatus.UNSUPPORTED_MEDIA_TYPE,
        "Unsupported media type",
        null,
        "UNSUPPORTED_MEDIA_TYPE");
  }

  @ExceptionHandler(MissingServletRequestParameterException.class)
  public ResponseEntity<Map<String, Object>> handleMissingParameter(
      MissingServletRequestParameterException ex) {
    Map<String, Object> errors =
        Map.of(ex.getParameterName(), "Required request parameter is missing");
    return build(HttpStatus.BAD_REQUEST, "Validation failed", errors, "VALIDATION_FAILED");
  }

  @ExceptionHandler(MethodArgumentTypeMismatchException.class)
  public ResponseEntity<Map<String, Object>> handleTypeMismatch(
      MethodArgumentTypeMismatchException ex) {
    Map<String, Object> errors =
        Map.of(ex.getName(), "Request parameter has an invalid value");
    return build(HttpStatus.BAD_REQUEST, "Validation failed", errors, "VALIDATION_FAILED");
  }

  @ExceptionHandler(AccessDeniedException.class)
  public ResponseEntity<Map<String, Object>> handleAccessDenied(AccessDeniedException ex) {
    return build(HttpStatus.FORBIDDEN, "You do not have permission", null, "FORBIDDEN");
  }

  @ExceptionHandler(DataIntegrityViolationException.class)
  public ResponseEntity<Map<String, Object>> handleConflict(
      DataIntegrityViolationException ex) {
    return build(
        HttpStatus.CONFLICT, "The request conflicts with existing data", null, "CONFLICT");
  }

  @ExceptionHandler(DataAccessException.class)
  public ResponseEntity<Map<String, Object>> handleData(DataAccessException ex) {
    return build(
        HttpStatus.SERVICE_UNAVAILABLE,
        "The service is temporarily unavailable",
        null,
        "SERVICE_UNAVAILABLE");
  }

  @ExceptionHandler(Exception.class)
  public ResponseEntity<Map<String, Object>> handleUnexpected(Exception ex) {
    return build(
        HttpStatus.INTERNAL_SERVER_ERROR,
        "An unexpected error occurred",
        null,
        "INTERNAL_SERVER_ERROR");
  }

  private ResponseEntity<Map<String, Object>> build(
      HttpStatus status, String message, Object errors) {
    return build(status, message, errors, status.name());
  }

  private ResponseEntity<Map<String, Object>> build(
      HttpStatus status, String message, Object errors, String code) {
    Map<String, Object> body = new LinkedHashMap<>();
    body.put("timestamp", LocalDateTime.now(ZoneId.systemDefault()).toString());
    body.put("status", status.value());
    body.put("error", status.getReasonPhrase());
    body.put("code", code);
    body.put("message", message);
    if (errors != null) body.put("errors", errors);
    return ResponseEntity.status(status).body(body);
  }
}
