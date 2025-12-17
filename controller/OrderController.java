package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.dto.OrderRequest;
import com.example.demo.model.Order;
import com.example.demo.repository.OrderRepository;
import com.example.demo.service.OrderService;

@RestController
@RequestMapping("/api/order")
//@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class OrderController {


    private final OrderRepository orderRepo;
    private final OrderService orderService;

    public OrderController(OrderRepository orderRepo, OrderService orderService) {
        this.orderRepo = orderRepo;
        this.orderService = orderService;
    }

    // 🔹 CREATE ORDER
//    @PostMapping("/add")
//    public Order addOrder(@RequestBody Order order) {
//        return orderRepo.save(order);
//    }

    // 🔹 GET ALL ORDERS
    @GetMapping("/all")
    public List<Order> getAllOrders() {
        return orderRepo.findAll();
    }
    
//    @PostMapping("/place")
//    public Order placeOrder(@RequestBody Order order) {
//        return orderRepo.save(order);
//    }


    // 🔹 GET ORDER BY ID
    @GetMapping("/{id}")
    public Order getById(@PathVariable Long id) {
        return orderRepo.findById(id).orElse(null);
    }

    // 🔹 UPDATE ORDER (ex: totalAmount)
    @PutMapping("/update/{id}")
    public Order updateOrder(@PathVariable Long id, @RequestBody Order newOrder) {
        return orderRepo.findById(id).map(o -> {
            o.setTotalPrice(newOrder.getTotalPrice());
            o.setItems(newOrder.getItems());
            o.setUser(newOrder.getUser());
            return orderRepo.save(o);
        }).orElse(null);
    }

    // 🔹 DELETE ORDER
    @DeleteMapping("/delete/{id}")
    public String deleteOrder(@PathVariable Long id) {
        orderRepo.deleteById(id);
        return "Order deleted";
    }
    
 // CREATE ORDER
//    @CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
    @PostMapping("/place")
    public Order placeOrder(@RequestBody OrderRequest orderReq) {
        return orderService.placeOrder(orderReq);
    }
}
