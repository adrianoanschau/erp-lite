package br.senac.erplite.inventoryservice.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import br.senac.erplite.inventoryservice.dto.ApiError;
import br.senac.erplite.inventoryservice.dto.ApiErrorResponse;
import br.senac.erplite.inventoryservice.service.InsufficientStockException;

@RestControllerAdvice
public class ApiExceptionHandler {
	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<ApiErrorResponse> handleValidation(MethodArgumentNotValidException exception) {
		FieldError fieldError = exception.getBindingResult().getFieldError();
		String field = fieldError == null ? null : fieldError.getField();
		String message = fieldError == null ? "Confira os dados enviados." : fieldError.getDefaultMessage();
		return error(HttpStatus.BAD_REQUEST, "validation", message, field);
	}

	@ExceptionHandler(HttpMessageNotReadableException.class)
	public ResponseEntity<ApiErrorResponse> handleInvalidJson(HttpMessageNotReadableException exception) {
		return error(HttpStatus.BAD_REQUEST, "invalid_json", "O corpo não é JSON.", null);
	}

	@ExceptionHandler(InsufficientStockException.class)
	public ResponseEntity<ApiErrorResponse> handleInsufficientStock(InsufficientStockException exception) {
		return error(HttpStatus.CONFLICT, "insufficient_stock", exception.getMessage(), null);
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
