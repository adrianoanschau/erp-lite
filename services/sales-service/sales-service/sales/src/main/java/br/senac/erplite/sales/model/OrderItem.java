package br.senac.erplite.sales.model;

import java.math.BigDecimal;

public class OrderItem {

    // PK
    private String id;

    // FK
    private String orderId;

    private String productId;
    private Integer quantity;
    private BigDecimal price;

    // Getters and Setters

    // ID
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    // ORDER ID
    public String getOrderId() {
        return orderId;
    }

    public void setOrderId(String orderId) {
        this.orderId = orderId;
    }

    // PRODUCT ID
    public String getProductId() {
        return productId;
    }

    public void setProductId(String productId) {
        this.productId = productId;
    }

    // QUANTITY
    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    // PRICE
    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

}
