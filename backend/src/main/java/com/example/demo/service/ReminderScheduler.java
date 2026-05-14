package com.example.demo.service;

import com.example.demo.model.Task;
import com.example.demo.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReminderScheduler {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private EmailService emailService;

    // Run every minute
    @Scheduled(fixedRate = 60000)
    public void checkAndSendReminders() {
        try {
            LocalDateTime now = LocalDateTime.now();
            LocalDateTime oneMinuteFromNow = now.plusMinutes(1);

            List<Task> pendingReminders = taskRepository.findAll(); 
            
            for (Task task : pendingReminders) {
                if (task.isReminderEnabled() && !task.isCompleted() && task.getReminderTime() != null) {
                    // Check if reminderTime is within the current minute window
                    if (task.getReminderTime().isAfter(now.minusSeconds(30)) && task.getReminderTime().isBefore(oneMinuteFromNow)) {
                        try {
                            emailService.sendTaskReminderEmail(task.getUserEmail(), task.getTitle());
                            System.out.println(">>> Neural Pulse: Email Dispatched for " + task.getTitle());
                        } catch (Exception emailErr) {
                            System.err.println("Email send failed for task: " + task.getTitle());
                        }
                        
                        // Disable reminder to prevent duplicate emails
                        task.setReminderEnabled(false);
                        taskRepository.save(task);
                    }
                }
            }
        } catch (Exception e) {
            System.err.println("ReminderScheduler error (non-critical): " + e.getMessage());
        }
    }
}
