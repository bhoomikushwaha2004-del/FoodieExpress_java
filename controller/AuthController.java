package com.example.demo.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.security.JwtTokenUtil;
import org.springframework.security.crypto.password.PasswordEncoder;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository repo;
    private final PasswordEncoder encoder;
    private final JwtTokenUtil jwtUtil;

    public AuthController(UserRepository repo, PasswordEncoder encoder, JwtTokenUtil jwtUtil) {
        this.repo = repo;
        this.encoder = encoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> body) {

        String email = body.get("email");
        String password = body.get("password");

        User user = repo.findByEmail(email)
                .orElse(null);

        if (user == null || !encoder.matches(password, user.getPassword())) {
            return Map.of("error", "Invalid credentials");
        }

        String token = jwtUtil.generateToken(user);

        return Map.of(
                "token", token,
                "user", user
        );
    }
}
