package br.senac.erplite.financeservice.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;

public record ErrorResponse(
        String code,
        String message,
        @JsonInclude(JsonInclude.Include.NON_NULL)
        String field
) {
}
