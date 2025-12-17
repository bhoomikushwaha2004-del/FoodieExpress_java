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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.MenuItem;
import com.example.demo.repository.MenuItemRepository;
import com.example.demo.service.MenuService;

@RestController
@RequestMapping("/api/menu")
//@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class MenuController {

    private final MenuItemRepository repo;
    private final MenuService menuService;

    public MenuController(MenuItemRepository repo,MenuService menuService) {
        this.repo = repo;
        this.menuService = menuService;
    }

    // 🔹 CREATE MENU ITEM
    @PostMapping("/add")
    public MenuItem addItem(@RequestBody MenuItem item) {
        return repo.save(item);
    }

    // 🔹 GET ALL MENU ITEMS
    @GetMapping("/all")
    public List<MenuItem> getAllMenu() {
        return menuService.getAllMenu();
    }
    
    @GetMapping("/category")
    public List<MenuItem> getByCategory(@RequestParam String category) {
        return menuService.getByCategory(category);
    }

    // 🔹 GET MENU ITEM BY ID
    @GetMapping("/{id}")
    public MenuItem getById(@PathVariable Long id) {
        return repo.findById(id).orElse(null);
    }
    
    @GetMapping("/search")
    public List<MenuItem> searchMenu(@RequestParam String name) {
        return menuService.searchByName(name);
    }

    // 🔹 UPDATE MENU ITEM
    @PutMapping("/update/{id}")
    public MenuItem updateItem(@PathVariable Long id, @RequestBody MenuItem newItem) {
        return repo.findById(id).map(item -> {
            item.setName(newItem.getName());
            item.setCategory(newItem.getCategory());
            item.setDescription(newItem.getDescription());
            item.setPrice(newItem.getPrice());
            item.setImageUrl(newItem.getImageUrl());
            return repo.save(item);
        }).orElse(null);
    }

    // 🔹 DELETE MENU ITEM
    @DeleteMapping("/delete/{id}")
    public String deleteItem(@PathVariable Long id) {
        repo.deleteById(id);
        return "Menu item deleted";
    }
}
