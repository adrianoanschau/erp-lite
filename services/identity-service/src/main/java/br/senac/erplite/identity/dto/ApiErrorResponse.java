package br.senac.erplite.identity.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

public record ApiErrorResponse(ErrorDetail error) {

	public record ErrorDetail(
		String code,
		String message,
		@JsonInclude(JsonInclude.Include.NON_NULL) String field
	) {
	}
}
