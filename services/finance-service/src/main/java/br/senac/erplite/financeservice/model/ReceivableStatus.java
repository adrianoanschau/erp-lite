
package br.senac.erplite.financeservice.model;

import com.fasterxml.jackson.annotation.JsonValue;

public enum ReceivableStatus {

    OPEN("open"),
    PAID("paid");

    private final String value;

    ReceivableStatus(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }
}
