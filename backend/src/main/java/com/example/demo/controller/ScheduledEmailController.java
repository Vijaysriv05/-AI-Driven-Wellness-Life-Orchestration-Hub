package com.example.demo.controller;

import com.example.demo.model.ScheduledEmail;
import com.example.demo.repository.ScheduledEmailRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/emails")
@CrossOrigin(origins = "http://localhost:5173")
public class ScheduledEmailController {

    @Autowired
    private ScheduledEmailRepository scheduledEmailRepository;

    @PostMapping("/schedule")
    public ResponseEntity<?> scheduleEmail(@RequestBody ScheduledEmail email) {
        try {
            ScheduledEmail saved = scheduledEmailRepository.save(email);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to schedule: " + e.getMessage());
        }
    }

    @GetMapping("/user/{email}")
    public List<ScheduledEmail> getUserScheduledEmails(@PathVariable String email) {
        return scheduledEmailRepository.findByUserEmail(email);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteScheduledEmail(@PathVariable Long id) {
        scheduledEmailRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}
