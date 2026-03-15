package com.example.demo.repository;

import com.example.demo.model.Product;

import java.util.ArrayList;
import java.util.List;

public class ProductRepository {

    private List<Product> products = new ArrayList<>();

    public ProductRepository() {

        products.add(new Product("P001", "Laptop", 1200));
        products.add(new Product("P002", "Phone", 800));
        products.add(new Product("P003", "Tablet", 600));
        products.add(new Product("P004", "Monitor", 300));
        products.add(new Product("P005", "Keyboard", 50));
        products.add(new Product("P006", "Mouse", 30));
        products.add(new Product("P007", "Headphone", 150));
        products.add(new Product("P008", "Speaker", 200));
        products.add(new Product("P009", "Camera", 900));
        products.add(new Product("P010", "Smart Watch", 250));

    }

    public List<Product> findAll() {
        return products;
    }
    public Product findById(String id) {
        for (Product p : products) {
            if (p.getId().equals(id)) {
                return p;
            }
        }
        return null;
    }

    public Boolean updateStock(String productId, int quantity) {

        for (Product product : products) {
            if (product.getId().equals(productId)) {
                if (product.getStock() < quantity) {
                    return false;
                }

                int newStock = product.getStock() - quantity;
                product.setStock(newStock);

                return true;
            }
        }
        return false;
    }

}