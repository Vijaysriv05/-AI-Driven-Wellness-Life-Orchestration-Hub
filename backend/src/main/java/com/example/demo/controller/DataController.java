package com.example.demo.controller;

import com.example.demo.model.*;
import com.example.demo.repository.*;
import com.example.demo.service.OrchestrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/orchestration")
@CrossOrigin(origins = "*")
public class DataController {

    @Autowired
    private WellnessLogRepository wellnessLogRepository;

    @Autowired
    private BehaviorLogRepository behaviorLogRepository;

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private OrchestrationService orchestrationService;

    @PostMapping("/profile")
    public ResponseEntity<?> saveProfile(@RequestBody Profile profile, @RequestParam String email) {
        profile.setUserEmail(email);
        return ResponseEntity.ok(profileRepository.save(profile));
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(@RequestParam String email) {
        return profileRepository.findByUserEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/user-data")
    public ResponseEntity<?> saveWellnessLog(@RequestBody WellnessLog log, @RequestParam String email) {
        log.setUserEmail(email);
        return ResponseEntity.ok(wellnessLogRepository.save(log));
    }

    @PostMapping("/behavior-log")
    public ResponseEntity<?> saveBehaviorLog(@RequestBody BehaviorLog log, @RequestParam String email) {
        log.setUserEmail(email);
        return ResponseEntity.ok(behaviorLogRepository.save(log));
    }

    @GetMapping("/predict")
    public ResponseEntity<?> getPredictions(@RequestParam String email) {
        return ResponseEntity.ok(orchestrationService.getPredictions(email));
    }

    @GetMapping("/recommend")
    public ResponseEntity<?> getRecommendations(@RequestParam String email) {
        return ResponseEntity.ok(orchestrationService.getRecommendations(email));
    }
}
