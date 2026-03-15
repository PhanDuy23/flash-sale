package com.example.demo.model;

public class OrderResponse {

    private boolean success;
    private String message;

    public OrderResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
    }

    public boolean isSuccess() { return success; }
    public String getMessage() { return message; }
}
