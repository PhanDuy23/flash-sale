package com.example.demo.controller;

import com.example.demo.model.Customer;
import com.example.demo.model.OrderRequest;
import com.example.demo.model.OrderResponse;
import com.example.demo.model.Product;
import com.example.demo.repository.CustomerRepository;
import com.example.demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/flash-sale")
public class OrderController {

    private Map<String, Integer> userPurchase = new HashMap<>();
    private static final int MAX_PER_USER = 2;
    @PostMapping("/order")
    public OrderResponse order(@RequestBody OrderRequest orderRequest) {
        CustomerRepository customerRepo = new CustomerRepository();
        Customer customer = customerRepo.findById(orderRequest.getUserId());
        if(customer == null){
            return new OrderResponse(false, "khong tim thay nguoi dung");
        }

        ProductRepository productRepo = new ProductRepository();
        Product product =  productRepo.findById(orderRequest.getProductId());
        if (product == null) {
            return new OrderResponse(false, "khong tim thay san pham");
        }

        String key = customer.getId() + "_" + product.getId();
        int purchased = userPurchase.getOrDefault(key, 0);

        if (purchased + orderRequest.getQuantity() > MAX_PER_USER) {
            return new OrderResponse(false, "quá giới hạn sản phẩm giảm giá");
        }

        if (product.getStock() < orderRequest.getQuantity() ) {
            return new OrderResponse(false, "hết hàng");
        }

        product.setStock(product.getStock() - orderRequest.getQuantity());
        userPurchase.put(key, purchased + orderRequest.getQuantity());
        return new OrderResponse(true, "Thành công");
    }
}