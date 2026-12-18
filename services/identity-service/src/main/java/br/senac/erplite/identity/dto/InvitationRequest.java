package br.senac.erplite.identity.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record InvitationRequest(
	@NotBlank(message = "Informe o nome.")
	String name,
	@NotBlank(message = "Informe o e-mail.")
	@Email(message = "Informe um e-mail válido.")
	String email
) {
}
