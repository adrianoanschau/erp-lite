
package br.senac.erplite.financeservice.exception;

public class PaymentFailedException extends RuntimeException {

    public PaymentFailedException(String id) {
        super("Payment failed for receivable: " + id);
    }
}
