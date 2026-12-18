package br.senac.erplite.salesservice.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import br.senac.erplite.salesservice.dto.ApiError;
import br.senac.erplite.salesservice.dto.ApiErrorResponse;
import br.senac.erplite.salesservice.service.OrderNotFoundException;

@RestControllerAdvice
public class ApiExceptionHandler {
	@ExceptionHandler(OrderNotFoundException.class)
	public ResponseEntity<ApiErrorResponse> handleOrderNotFound(OrderNotFoundException exception) {
		return error(HttpStatus.NOT_FOUND, "not_found", exception.getMessage(), null);
	}

	@ExceptionHandler(HttpMessageNotReadableException.class)
	public ResponseEntity<ApiErrorResponse> handleInvalidJson(HttpMessageNotReadableException exception) {
		return error(HttpStatus.BAD_REQUEST, "invalid_json", "O corpo não é JSON.", null);
	}

	@ExceptionHandler(NoResourceFoundException.class)
	public ResponseEntity<ApiErrorResponse> handleNotFound(NoResourceFoundException exception) {
		return error(HttpStatus.NOT_FOUND, "not_found", "Recurso não encontrado.", null);
	}

	private ResponseEntity<ApiErrorResponse> error(
			HttpStatus status,
			String code,
			String message,
			String field) {
		return ResponseEntity.status(status)
				.body(new ApiErrorResponse(new ApiError(code, message, field)));
	}
}
