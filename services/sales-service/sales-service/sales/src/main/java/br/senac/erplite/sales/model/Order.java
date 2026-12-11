package br.senac.erplite.sales.model;

import java.math.BigDecimal;
import java.util.List;

public class Order {
    private String id;
    private String customerId;
    private BigDecimal total;
    private String status;
    private List<OrderItem> itens;

    // Getters and Setters

    // ID
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    // CUSTOMER ID
    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    // TOTAL
    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }

    // STATUS
    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    // Implementando a lista para os items
    public List<OrderItem> getItems() {
        return itens;
    }

    public void setItems(List<OrderItem> itens) {
        this.itens = itens;
    }

}
