package br.senac.erplite.inventoryservice.model;

public record StockMovement(
		String id,
		String type,
		String productId,
		int quantity,
		String origin) {
}
