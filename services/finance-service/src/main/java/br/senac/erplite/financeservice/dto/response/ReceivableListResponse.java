package br.senac.erplite.financeservice.dto.response;

import br.senac.erplite.financeservice.model.Receivable;
import java.util.List;

public record ReceivableListResponse(
    List<Receivable> items
) {
}
