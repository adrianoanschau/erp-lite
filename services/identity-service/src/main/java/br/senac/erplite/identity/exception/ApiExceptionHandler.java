package br.senac.erplite.identity.exception;

import br.senac.erplite.identity.dto.ApiErrorResponse;
import br.senac.erplite.identity.dto.ApiErrorResponse.ErrorDetail;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.resource.NoResourceFoundException;

@RestControllerAdvice
public class ApiExceptionHandler {

	@ExceptionHandler(ApiException.class)
	public ResponseEntity<ApiErrorResponse> handleApiException(ApiException exception) {
		return ResponseEntity.status(exception.getStatus())
			.body(new ApiErrorResponse(new ErrorDetail(
				exception.getCode(),
				exception.getMessage(),
				exception.getField()
			)));
	}

	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<ApiErrorResponse> handleValidationException(
		MethodArgumentNotValidException exception
	) {
		var error = exception.getBindingResult().getFieldErrors().stream()
			.findFirst()
			.map(fieldError -> new ErrorDetail(
				"validation",
				fieldError.getDefaultMessage(),
				fieldError.getField()
			))
			.orElseGet(() -> new ErrorDetail(
				"validation",
				"Confira os dados enviados.",
				null
			));

		return ResponseEntity.badRequest().body(new ApiErrorResponse(error));
	}

	@ExceptionHandler(HttpMessageNotReadableException.class)
	public ResponseEntity<ApiErrorResponse> handleInvalidJson() {
		return ResponseEntity.badRequest().body(new ApiErrorResponse(new ErrorDetail(
			"invalid_json",
			"O corpo não é JSON.",
			null
		)));
	}

	@ExceptionHandler(NoResourceFoundException.class)
	public ResponseEntity<ApiErrorResponse> handleNotFound() {
		return ResponseEntity.status(HttpStatus.NOT_FOUND)
			.body(new ApiErrorResponse(new ErrorDetail(
				"not_found",
				"Recurso não encontrado.",
				null
			)));
	}
}
