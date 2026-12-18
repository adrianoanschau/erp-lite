package br.senac.erplite.identity.dto;

import jakarta.validation.constraints.NotBlank;

public record SetPasswordRequest(
	@NotBlank(message = "Informe a senha.")
	String password
) {
}
