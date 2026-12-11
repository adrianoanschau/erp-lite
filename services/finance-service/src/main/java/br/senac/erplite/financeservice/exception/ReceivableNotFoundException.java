package br.senac.erplite.financeservice.exception;

public class ReceivableNotFoundException extends RuntimeException {

    public ReceivableNotFoundException(String id) {
        super("Receivable not found: " + id);
    }
}
