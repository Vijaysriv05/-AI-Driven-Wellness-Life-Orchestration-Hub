package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AuthController {

    public static class AuthRequest {
        private String email;
        private String password;
        
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class RegisterRequest {
        private String name;
        private String email;
        private String password;
        private String role;
        
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
    }

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private com.example.demo.service.EmailService emailService;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody RegisterRequest request) {
        if (request.getEmail() == null || request.getPassword() == null) {
            return ResponseEntity.badRequest().body("{\"message\":\"Error: Email and password are required\"}");
        }

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("{\"message\":\"User already exists\"}");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword())); // BCrypt Hashing enabled

        String assignedRole = "ROLE_USER";
        if (request.getRole() != null) {
            if (request.getRole().equalsIgnoreCase("Admin")) {
                assignedRole = "ROLE_ADMIN";
            }
        }
        user.setRole(assignedRole);

        // If this is the first user ever, auto-activate as admin
        long userCount = userRepository.count();
        if (userCount == 0) {
            user.setStatus("ACTIVE");
            user.setRole("ROLE_ADMIN");
        } else {
            user.setStatus("PENDING");
        }

        userRepository.save(user);

        // Send welcome email asynchronously
        emailService.sendWelcomeEmail(user.getEmail(), user.getName());

        return ResponseEntity.ok("{\"message\":\"Registration successful. Account awaiting admin approval.\"}");
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody AuthRequest request) {
        if (request.getEmail() == null || request.getPassword() == null) {
            return ResponseEntity.badRequest().body("{\"message\":\"Error: Email and password are required\"}");
        }

        Optional<User> userOptional = userRepository.findByEmail(request.getEmail());

        if (userOptional.isPresent()) {
            User user = userOptional.get();
            String storedPassword = user.getPassword();
            boolean passwordMatches = false;

            // Check if stored password is a BCrypt hash (starts with $2a$, $2b$, $2y$)
            boolean isBcrypt = storedPassword != null && storedPassword.startsWith("$2");

            if (isBcrypt) {
                // Modern path: compare using BCrypt
                passwordMatches = passwordEncoder.matches(request.getPassword(), storedPassword);
            } else {
                // Legacy migration path: plain-text password in DB
                passwordMatches = request.getPassword().equals(storedPassword);
                if (passwordMatches) {
                    // Auto-migrate: re-hash the plain-text password and save it
                    user.setPassword(passwordEncoder.encode(request.getPassword()));
                    userRepository.save(user);
                }
            }

            if (passwordMatches) {
                boolean isAdmin = "ROLE_ADMIN".equalsIgnoreCase(user.getRole());

                // Admins bypass status check; regular users must be ACTIVE
                if (!isAdmin && !"ACTIVE".equalsIgnoreCase(user.getStatus())) {
                    String statusMsg = "PENDING".equalsIgnoreCase(user.getStatus())
                                       ? "Your account is pending admin approval."
                                       : "Your account has been deactivated. Contact support.";
                    return ResponseEntity.status(403).body("{\"message\":\"" + statusMsg + "\"}");
                }

                String jwt = jwtUtil.generateToken(user.getEmail(), user.getRole());

                Map<String, Object> response = new HashMap<>();
                response.put("token", jwt);
                response.put("name", user.getName());
                response.put("email", user.getEmail());
                response.put("role", user.getRole());
                response.put("status", user.getStatus());

                return ResponseEntity.ok(response);
            }
        }
        return ResponseEntity.status(401).body("{\"message\":\"Invalid email or password\"}");
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody AuthRequest request) {
        if (request.getEmail() == null) {
            return ResponseEntity.badRequest().body("{\"message\":\"Error: Email required\"}");
        }
        Optional<User> userOptional = userRepository.findByEmail(request.getEmail());
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            emailService.sendForgotPasswordEmail(user.getEmail(), user.getPassword());
            return ResponseEntity.ok("{\"message\":\"Recovery email sent if the account exists.\"}");
        }
        // Always return success to prevent email enumeration
        return ResponseEntity.ok("{\"message\":\"Recovery email sent if the account exists.\"}");
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @PutMapping("/status/{id}")
    public ResponseEntity<?> updateUserStatus(@PathVariable Long id, @RequestBody Map<String, String> statusUpdate) {
        Optional<User> userOptional = userRepository.findById(id);
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            String newStatus = statusUpdate.get("status");
            if (newStatus != null) {
                user.setStatus(newStatus.toUpperCase());
                userRepository.save(user);
                return ResponseEntity.ok("{\"message\":\"User status updated to " + newStatus + "\"}");
            }
            return ResponseEntity.badRequest().body("{\"message\":\"Status is required\"}");
        }
        return ResponseEntity.notFound().build();
    }
}
