
package br.senac.erplite.registry_service.dto;

import java.util.List;

public record ItemsResponse<T>(List<T> items) { /*lista de itens */
}
