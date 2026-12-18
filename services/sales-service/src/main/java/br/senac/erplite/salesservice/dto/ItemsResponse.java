package br.senac.erplite.salesservice.dto;

import java.util.List;

public record ItemsResponse<T>(List<T> items) {
}
