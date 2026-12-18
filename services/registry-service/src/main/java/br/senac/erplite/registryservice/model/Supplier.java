package br.senac.erplite.registryservice.model;

public record Supplier(
		String id,
		String name,
		String email,
		String phone,
		String status) {
}
