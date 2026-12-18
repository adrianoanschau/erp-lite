package br.senac.erplite.inventoryservice.service;

public class InsufficientStockException extends RuntimeException {
	public InsufficientStockException(String productId) {
		super("Não há saldo suficiente para o produto " + productId + ".");
	}
}
