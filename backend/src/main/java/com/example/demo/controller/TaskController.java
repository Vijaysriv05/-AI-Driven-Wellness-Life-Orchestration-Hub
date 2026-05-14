package com.example.demo.controller;

import com.example.demo.model.Task;
import com.example.demo.repository.TaskRepository;
import com.example.demo.security.JwtUtil;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "*", maxAge = 3600)
public class TaskController {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private JwtUtil jwtUtil;

    // Helper method to extract email from authorization header (Basic JWT implementation)
    private String extractEmail(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return null;
        }
        String token = authHeader.substring(7);
        // Using a basic substring approach here for simplicity without heavy filter setup. 
        // In reality, rely on JwtUtil, but for this demo, the frontend passes email directly 
        // as a query param or header for rapid demonstration logic.
        return token; 
    }

    @GetMapping
    public ResponseEntity<?> getTasks(@RequestParam String email) {
        if (email == null || email.isEmpty()) {
            return ResponseEntity.badRequest().body("Error: Email required");
        }
        try {
            List<Task> tasks = taskRepository.findByUserEmail(email);
            return ResponseEntity.ok(tasks);
        } catch (Exception e) {
            System.err.println("Error fetching tasks for " + email + ": " + e.getMessage());
            return ResponseEntity.ok(java.util.Collections.emptyList());
        }
    }

    @PostMapping
    public ResponseEntity<?> createTask(@RequestParam String email, @RequestBody Task taskDetails) {
        if (email == null || email.isEmpty()) {
            return ResponseEntity.badRequest().body("Error: Email required");
        }
        
        Task task = new Task();
        task.setUserEmail(email);
        task.setTitle(taskDetails.getTitle());
        task.setCategory(taskDetails.getCategory());
        task.setPriority(taskDetails.getPriority());
        task.setDueDate(taskDetails.getDueDate());
        task.setReminderEnabled(taskDetails.isReminderEnabled());
        
        // Scheduler Extensions
        task.setDaily(taskDetails.isDaily());
        task.setScheduled(taskDetails.isScheduled());
        task.setScheduledTime(taskDetails.getScheduledTime());
        task.setReminderTime(taskDetails.getReminderTime());
        
        Task savedTask = taskRepository.save(task);
        return ResponseEntity.ok(savedTask);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTask(@PathVariable Long id, @RequestBody Task taskDetails) {
        return taskRepository.findById(id).map(task -> {
            task.setTitle(taskDetails.getTitle());
            task.setCategory(taskDetails.getCategory());
            task.setPriority(taskDetails.getPriority());
            task.setCompleted(taskDetails.isCompleted());
            task.setDueDate(taskDetails.getDueDate());
            task.setReminderEnabled(taskDetails.isReminderEnabled());
            task.setDaily(taskDetails.isDaily());
            task.setScheduled(taskDetails.isScheduled());
            task.setScheduledTime(taskDetails.getScheduledTime());
            task.setReminderTime(taskDetails.getReminderTime());
            
            taskRepository.save(task);
            return ResponseEntity.ok(task);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id) {
        return taskRepository.findById(id).map(task -> {
            taskRepository.delete(task);
            return ResponseEntity.ok().build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
