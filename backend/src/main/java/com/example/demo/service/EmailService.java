package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendWelcomeEmail(String toEmail, String name) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("aiintern20.project@gmail.com");
        message.setTo(toEmail);
        message.setSubject("Welcome to SmartLife AI 🚀");
        message.setText("Hello " + name + ",\n\nWelcome to SmartLife AI! We are thrilled to have you onboard.\n\nYour predictive life orchestration engine is ready. Let's start taking control of your well-being and productivity together.\n\nBest,\nThe SmartLife AI Team");

        new Thread(() -> {
            try {
                mailSender.send(message);
                System.out.println("Welcome email sent successfully to " + toEmail);
            } catch (Exception e) {
                System.err.println("Failed to send welcome email: " + e.getMessage());
            }
        }).start(); // Run async to prevent blocking API
    }

    public void sendTaskReminderEmail(String toEmail, String taskTitle) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("aiintern20.project@gmail.com");
        message.setTo(toEmail);
        message.setSubject("⏰ SmartLife AI Task Alert: " + taskTitle);
        message.setText("Secure life orchestration alert.\n\nYour task '" + taskTitle + "' is due now.\n\nBest,\nNeural Core Monitoring");

        new Thread(() -> {
            try {
                mailSender.send(message);
                System.out.println("Reminder email sent for: " + taskTitle);
            } catch (Exception e) {
                System.err.println("Failed to send reminder email: " + e.getMessage());
            }
        }).start();
    }

    public void sendForgotPasswordEmail(String toEmail, String password) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("aiintern20.project@gmail.com");
        message.setTo(toEmail);
        message.setSubject("SmartLife AI - Password Recovery");
        message.setText("Secure neural core access requested.\n\nYour password is: " + password);

        new Thread(() -> {
            try {
                mailSender.send(message);
            } catch (Exception e) {
                System.err.println("Error: " + e.getMessage());
            }
        }).start();
    }

    public void sendScheduledEmail(String toEmail, String subject, String body) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("aiintern20.project@gmail.com");
        message.setTo(toEmail);
        message.setSubject(subject);
        message.setText(body + "\n\n---\nNeural Orchestration Alert via SmartLife AI");

        new Thread(() -> {
            try {
                mailSender.send(message);
                System.out.println("Strategic Email sent to " + toEmail);
            } catch (Exception e) {
                System.err.println("Failed to send scheduled email: " + e.getMessage());
            }
        }).start();
    }
}
