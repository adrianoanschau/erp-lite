package br.senac.erplite.inventoryservice.dto;

import java.util.List;

public record StockListResponse(List<StockResponse> items) {
}
