package com.example.demo.service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository repo;
    private final PasswordEncoder encoder;

    public UserService(UserRepository repo, PasswordEncoder encoder) {
        this.repo = repo;
        this.encoder = encoder;
    }

    // ⭐ SIGNUP (CREATE USER)
    public User signup(User user) {

        // check email exists
//        if (repo.findByEmail(user.getEmail()) != null) {
//            return null;
//        }

        // hash password
        user.setPassword(encoder.encode(user.getPassword()));
        return repo.save(user);
    }

    // ⭐ LOGIN USER
    public User login(String email, String password) {

        User user = repo.findByEmail(email).orElse(null);

        if (user == null) {
            return null; // email not found
        }

        if (!encoder.matches(password, user.getPassword())) {
            return null; // wrong password
        }

        return user;
    }

    // ⭐ GET ALL USERS
    public List<User> getAllUsers() {
        return repo.findAll();
    }

    // ⭐ GET USER BY ID
    public User getUserById(Long id) {
        return repo.findById(id).orElse(null);
    }

    // ⭐ UPDATE USER
    public User updateUser(Long id, User updatedUser) {
        return repo.findById(id).map(u -> {
            u.setName(updatedUser.getName());
            u.setEmail(updatedUser.getEmail());
            return repo.save(u);
        }).orElse(null);
    }

    // ⭐ DELETE USER
    public String deleteUser(Long id) {
        repo.deleteById(id);
        return "User deleted";
    }
}
