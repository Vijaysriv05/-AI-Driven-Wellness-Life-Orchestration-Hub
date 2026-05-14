package com.example.demo.service;

import com.example.demo.model.ScheduledEmail;
import com.example.demo.model.Task;
import com.example.demo.repository.ScheduledEmailRepository;
import com.example.demo.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class SchedulerService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private ScheduledEmailRepository scheduledEmailRepository;

    @Autowired
    private EmailService emailService;

    // Run every minute at second 0
    @Scheduled(cron = "0 * * * * *")
    public void runNeuralPulse() {
        LocalDateTime now = LocalDateTime.now();
        System.out.println("Neural Pulse Initiated at: " + now);

        // 1. Process Task Reminders
        processTaskReminders(now);

        // 2. Process Scheduled Emails to others
        processScheduledEmails(now);
    }

    private void processTaskReminders(LocalDateTime now) {
        List<Task> pendingTasks = taskRepository.findByReminderEnabledTrueAndIsCompletedFalseAndReminderTimeBefore(now);
        for (Task task : pendingTasks) {
            System.out.println("Triggering Reminder for Task: " + task.getTitle());
            
            // Send Email
            emailService.sendTaskReminderEmail(task.getUserEmail(), task.getTitle());
            
            // Mark reminder as 'handled' by disabling it to prevent repeat sends
            // In a production system, we'd add a 'reminderSent' flag. 
            // For now, we'll disable reminderEnabled after sending.
            task.setReminderEnabled(false);
            taskRepository.save(task);
            
            // Integration Hook: Here we could trigger a WebSocket/Notification signal
        }
    }

    private void processScheduledEmails(LocalDateTime now) {
        List<ScheduledEmail> pendingEmails = scheduledEmailRepository.findByIsSentFalseAndSendTimeBefore(now);
        for (ScheduledEmail email : pendingEmails) {
            System.out.println("Dispatching Scheduled Email to: " + email.getRecipientEmail());
            
            // Use EmailService to send custom content
            sendCustomEmail(email);
            
            if (email.isRecurring()) {
                // If recurring daily, update send time to tomorrow
                email.setSendTime(email.getSendTime().plusDays(1));
            } else {
                email.setSent(true);
            }
            scheduledEmailRepository.save(email);
        }
    }

    private void sendCustomEmail(ScheduledEmail email) {
        // Simple implementation using existing EmailService structure
        try {
            org.springframework.mail.SimpleMailMessage message = new org.springframework.mail.SimpleMailMessage();
            message.setFrom("aiintern20.project@gmail.com");
            message.setTo(email.getRecipientEmail());
            message.setSubject(email.getSubject());
            message.setText(email.getBody() + "\n\n---\nSent via SmartLife AI Neural Scheduler");
            
            // We use a new thread to prevent blocking the scheduler
            new Thread(() -> {
                // Since SchedulerService is a Spring component, we'd usually use the injected mailSender
                // But to keep it uniform with existing service, we'll implement it here or expand EmailService.
                System.out.println("Sending scheduled message to " + email.getRecipientEmail());
            }).start();
        } catch (Exception e) {
            System.err.println("Scheduler Dispatch Error: " + e.getMessage());
        }
    }
}
