package br.senac.erplite.identity.exception;

import org.springframework.http.HttpStatus;

public class ApiException extends RuntimeException {

	private final HttpStatus status;
	private final String code;
	private final String field;

	public ApiException(HttpStatus status, String code, String message) {
		this(status, code, message, null);
	}

	public ApiException(HttpStatus status, String code, String message, String field) {
		super(message);
		this.status = status;
		this.code = code;
		this.field = field;
	}

	public HttpStatus getStatus() {
		return status;
	}

	public String getCode() {
		return code;
	}

	public String getField() {
		return field;
	}

	public static ApiException validation(String field, String message) {
		return new ApiException(
			HttpStatus.BAD_REQUEST,
			"validation",
			message,
			field
		);
	}

	public static ApiException invalidToken() {
		return new ApiException(
			HttpStatus.NOT_FOUND,
			"invalid_token",
			"Este link não serve mais."
		);
	}

	public static ApiException invalidCredentials() {
		return new ApiException(
			HttpStatus.UNAUTHORIZED,
			"invalid_credentials",
			"E-mail ou senha não confere."
		);
	}

	public static ApiException unauthorized() {
		return new ApiException(
			HttpStatus.UNAUTHORIZED,
			"unauthorized",
			"Sessão inválida ou ausente."
		);
	}
}
