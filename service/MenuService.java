package com.example.demo.service;

import com.example.demo.model.MenuItem;
import com.example.demo.repository.MenuItemRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MenuService {

    private final MenuItemRepository menuRepo;

    public MenuService(MenuItemRepository menuRepo) {
        this.menuRepo = menuRepo;
    }

//    public List<MenuItem> getAllMenuItems() {
//        return menuRepo.findAll();
//    }
    
    public List<MenuItem> getAllMenu() {
        return menuRepo.findAll();
    }

    public List<MenuItem> getByCategory(String category) {
        return menuRepo.findByCategoryIgnoreCase(category);
    }

    public MenuItem addMenuItem(MenuItem item) {
        return menuRepo.save(item);
    }
    
    public List<MenuItem> searchByName(String name) {
        return menuRepo.findByNameContainingIgnoreCase(name);
    }
    
    
}
