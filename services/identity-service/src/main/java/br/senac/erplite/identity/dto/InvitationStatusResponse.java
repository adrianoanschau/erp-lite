package br.senac.erplite.identity.dto;

public record InvitationStatusResponse(boolean valid, String name, String email) {
}
