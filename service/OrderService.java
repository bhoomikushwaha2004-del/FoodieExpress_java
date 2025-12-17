package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import com.example.demo.dto.OrderRequest;
import com.example.demo.model.MenuItem;
import com.example.demo.model.Order;
import com.example.demo.model.OrderItem;
import com.example.demo.model.User;
import com.example.demo.repository.MenuItemRepository;
import com.example.demo.repository.OrderRepository;
import com.example.demo.repository.UserRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepo;
    private final MenuItemRepository menuRepo;
    private final UserRepository userRepo;

    public OrderService(OrderRepository orderRepo,
                        MenuItemRepository menuRepo,
                        UserRepository userRepo) {
        this.orderRepo = orderRepo;
        this.menuRepo = menuRepo;
        this.userRepo = userRepo;
    }

    public Order placeOrder(OrderRequest req) {

        Order order = new Order();

        order.setTotalPrice(req.getTotalAmount());
        order.setCustomerName(req.getName());
        order.setAddress(req.getAddress());
        order.setMobile(req.getMobile());
        order.setPaymentMode(req.getPaymentMode());
        order.setPaymentId(req.getPaymentId());

        // 🔐 USER FROM JWT
        String email = ((UserDetails) SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal())
                .getUsername();

        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        order.setUser(user);

        List<OrderItem> items = new ArrayList<>();

        for (OrderRequest.OrderItemDTO dto : req.getItems()) {
            MenuItem menu = menuRepo.findById(dto.getMenuItemId())
                    .orElseThrow(() -> new RuntimeException("Menu not found"));

            OrderItem item = new OrderItem();
            item.setMenuItem(menu);
            item.setQuantity(dto.getQuantity());
            item.setPrice(dto.getPrice());
            item.setOrder(order);

            items.add(item);
        }

        order.setItems(items);

        return orderRepo.save(order);
    }

}
