package com.example.demo.repository;

import com.example.demo.model.Customer;

import java.util.ArrayList;
import java.util.List;

public class CustomerRepository {

    private List<Customer> customers = new ArrayList<>();

    public CustomerRepository() {

        customers.add(new Customer("C001", "Nguyen Van A", "a@gmail.com"));
        customers.add(new Customer("C002", "Tran Thi B", "b@gmail.com"));
        customers.add(new Customer("C003", "Le Van C", "c@gmail.com"));
        customers.add(new Customer("C004", "Pham Thi D", "d@gmail.com"));
        customers.add(new Customer("C005", "Hoang Van E", "e@gmail.com"));

    }

    public List<Customer> findAll() {
        return customers;
    }

    public Customer findById(String id) {

        for (Customer c : customers) {
            if (c.getId().equals(id)) {
                return c;
            }
        }

        return null;
    }

}