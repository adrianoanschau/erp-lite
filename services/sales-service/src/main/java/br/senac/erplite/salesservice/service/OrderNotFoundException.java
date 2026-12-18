package br.senac.erplite.salesservice.service;

public class OrderNotFoundException extends RuntimeException {
	public OrderNotFoundException(String id) {
		super("Pedido não encontrado.");
	}
}
