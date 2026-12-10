package br.senac.erplite.inventoryservice.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;

public record CreateStockMovementRequest(
		@NotBlank(message = "Informe o tipo.")
		@Pattern(regexp = "in|out", message = "Informe um tipo válido.")
		String type,
		@NotBlank(message = "Informe o produto.")
		String productId,
		@NotNull(message = "Informe a quantidade.")
		@Positive(message = "Informe uma quantidade positiva.")
		Integer quantity,
		@NotBlank(message = "Informe a origem.")
		@Pattern(regexp = "manual|sale|purchase", message = "Informe uma origem válida.")
		String origin) {
}
