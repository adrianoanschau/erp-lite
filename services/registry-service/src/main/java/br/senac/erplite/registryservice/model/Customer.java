package br.senac.erplite.registryservice.model;

public record Customer(
		String id,
		String name,
		String email,
		String document,
		String phone,
		String status) {
}
