package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.UserService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@RestController
@RequestMapping("/api/user")
//@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class UserController {

    private final UserService userService;
    private final UserRepository repo;

    public UserController(UserService userService, UserRepository repo) {
        this.userService = userService;
        this.repo = repo;
    }

    // 🔹 CREATE USER (SIGNUP)
    @PostMapping("/signup")
    public User signup(@RequestBody User user) {
        return userService.signup(user);
    }

    // 🔹 LOGIN USER
//    @PostMapping("/login")
//    public User login(@RequestBody User userReq) {
//        return userService.login(userReq.getEmail(), userReq.getPassword());
//    }

    // 🔹 GET ALL USERS
    @GetMapping("/all")
    public List<User> getAll() {
        return repo.findAll();
    }

    // 🔹 GET USER BY ID
    @GetMapping("/{id}")
    public User getById(@PathVariable Long id) {
        return repo.findById(id).orElse(null);
    }

    // 🔹 UPDATE USER
    @PutMapping("/update/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User updated) {
        return repo.findById(id).map(u -> {
            u.setName(updated.getName());
            u.setEmail(updated.getEmail());
            return repo.save(u);
        }).orElse(null);
    }

    // 🔹 DELETE USER
    @DeleteMapping("/delete/{id}")
    public String deleteUser(@PathVariable Long id) {
        repo.deleteById(id);
        return "User deleted";
    }
}
