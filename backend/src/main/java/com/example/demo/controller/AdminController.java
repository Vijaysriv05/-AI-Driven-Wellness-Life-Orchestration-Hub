package com.example.demo.controller;

import com.example.demo.model.SupportRequest;
import com.example.demo.model.User;
import com.example.demo.repository.SupportRequestRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AdminController {

    @Autowired
    private SupportRequestRepository supportRequestRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TaskRepository taskRepository;

    @GetMapping("/tickets")
    public ResponseEntity<List<SupportRequest>> getAllTickets() {
        return ResponseEntity.ok(supportRequestRepository.findAll());
    }

    @PutMapping("/tickets/{id}/status")
    public ResponseEntity<?> updateTicketStatus(@PathVariable Long id, @RequestBody Map<String, String> statusUpdate) {
        return supportRequestRepository.findById(id).map(ticket -> {
            ticket.setStatus(statusUpdate.get("status").toUpperCase());
            supportRequestRepository.save(ticket);
            return ResponseEntity.ok("{\"message\":\"Ticket status updated to " + ticket.getStatus() + "\"}");
        }).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user-performance")
    public ResponseEntity<List<Map<String, Object>>> getUserPerformance() {
        List<User> allUsers = userRepository.findAll();
        List<Map<String, Object>> performance = allUsers.stream().map(user -> {
            Map<String, Object> stats = new HashMap<>();
            stats.put("id", user.getId());
            stats.put("name", user.getName());
            stats.put("email", user.getEmail());
            stats.put("role", user.getRole());
            stats.put("status", user.getStatus());
            
            // Calculate task counts
            long taskCount = taskRepository.findByUserEmail(user.getEmail()).size();
            stats.put("tasks", taskCount);
            
            // Mock dynamic neural score for dev visuals
            stats.put("score", 750 + (user.getId() * 12)); 
            
            return stats;
        }).collect(Collectors.toList());
        
        return ResponseEntity.ok(performance);
    }

    @GetMapping("/system-health")
    public ResponseEntity<Map<String, Object>> getSystemHealth() {
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("latency", "38ms");
        health.put("syncRate", "99.9%");
        health.put("memory", "42% used");
        health.put("activeSouls", userRepository.count());
        return ResponseEntity.ok(health);
    }
}
