package br.senac.erplite.salesservice.model;

import java.math.BigDecimal;

public record OrderItem(
		String productId,
		int quantity,
		BigDecimal unitPrice,
		BigDecimal total) {
}
