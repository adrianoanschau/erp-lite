package br.senac.erplite.identity.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record InitialAdminConfiguration(
	@NotBlank(message = "Configure o nome do administrador inicial.")
	String name,
	@NotBlank(message = "Configure o e-mail do administrador inicial.")
	@Email(message = "Configure um e-mail válido para o administrador inicial.")
	String email
) {
}
