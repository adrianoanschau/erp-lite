package br.senac.erplite.identity.model;

public record User(String id, String name, String email, String passwordHash) {
}
