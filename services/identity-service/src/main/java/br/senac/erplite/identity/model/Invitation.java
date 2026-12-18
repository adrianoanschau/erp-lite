package br.senac.erplite.identity.model;

import java.time.Instant;

public record Invitation(String userId, Instant expiresAt) {
}
