package br.senac.erplite.registry_service.model;

public record Supplier(
    String id,
    String name,
    String email,
    String phone,
    String status
) {
}