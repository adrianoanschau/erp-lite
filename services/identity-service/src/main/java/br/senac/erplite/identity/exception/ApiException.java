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

	public static ApiException setupAlreadyCompleted() {
		return new ApiException(
			HttpStatus.CONFLICT,
			"setup_already_completed",
			"O setup inicial já foi concluído."
		);
	}

	public static ApiException invalidSetupKey() {
		return new ApiException(
			HttpStatus.UNAUTHORIZED,
			"unauthorized",
			"A chave de setup está ausente ou é inválida."
		);
	}

	public static ApiException setupConfigurationError() {
		return new ApiException(
			HttpStatus.INTERNAL_SERVER_ERROR,
			"setup_configuration_error",
			"A configuração da chave de setup não está válida."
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
