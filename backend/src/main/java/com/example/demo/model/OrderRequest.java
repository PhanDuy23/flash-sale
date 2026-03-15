package com.example.demo.model;

public class OrderRequest {

    private String productId;
    private String userId;
    private int quantity;

    public String getProductId() { return productId; }
    public String getUserId() { return userId; }
    public int getQuantity() { return quantity; }

    public void setProductId(String productId) {
        this.productId = productId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }
}