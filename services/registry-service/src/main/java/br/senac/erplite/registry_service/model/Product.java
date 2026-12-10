package br.senac.erplite.registry_service.model;

import java.math.BigDecimal;

public record Product(
    String id,
    String name,
    String sku,
    BigDecimal price,
    String status
) {
}