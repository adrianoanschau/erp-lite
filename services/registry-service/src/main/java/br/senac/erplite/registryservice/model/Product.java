package br.senac.erplite.registryservice.model;

import java.math.BigDecimal;

public record Product(
		String id,
		String name,
		String sku,
		BigDecimal price,
		String status) {
}
