package br.senac.erplite.salesservice.model;

import java.math.BigDecimal;
import java.util.List;

public record Order(
		String id,
		String customerId,
		String status,
		BigDecimal total,
		List<OrderItem> items) {
}
