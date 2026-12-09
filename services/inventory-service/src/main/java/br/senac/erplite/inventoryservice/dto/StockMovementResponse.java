package br.senac.erplite.inventoryservice.dto;

public record StockMovementResponse(
		String id,
		String type,
		String productId,
		int quantity,
		String origin) {
}
