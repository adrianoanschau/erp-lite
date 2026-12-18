package br.senac.erplite.registryservice.dto;

import java.util.List;

public record ItemsResponse<T>(List<T> items) {
}
