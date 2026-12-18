
package br.senac.erplite.financeservice.model;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonProperty;

public class Receivable {

    private String id;
    private String orderId;
    private BigDecimal amount;
    private LocalDate dueDate;
    private ReceivableStatus status;
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private boolean simulatePaymentFailure;

    public Receivable(
            String id,
            String orderId,
            BigDecimal amount,
            LocalDate dueDate,
            ReceivableStatus status,
            boolean simulatePaymentFailure
    ) {
        this.id = id;
        this.orderId = orderId;
        this.amount = amount;
        this.dueDate = dueDate;
        this.status = status;
        this.simulatePaymentFailure = simulatePaymentFailure;
    }

    public String getId() {
        return id;
    }

    public String getOrderId() {
        return orderId;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public LocalDate getDueDate() {
        return dueDate;
    }

    public ReceivableStatus getStatus() {
        return status;
    }

    public boolean isSimulatePaymentFailure() {
        return simulatePaymentFailure;
    }

    public void markAsPaid() {
        this.status = ReceivableStatus.PAID;
    }
}
