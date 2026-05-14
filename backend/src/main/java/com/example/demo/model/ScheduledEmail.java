package com.example.demo.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "scheduled_emails")
public class ScheduledEmail {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail; // The sender (user)

    @Column(name = "recipient_email", nullable = false)
    private String recipientEmail; // The target

    @Column(nullable = false)
    private String subject;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String body;

    @Column(name = "send_time", nullable = false)
    private LocalDateTime sendTime;

    @Column(name = "is_recurring")
    private Boolean isRecurring = false;

    @Column(name = "is_sent")
    private Boolean isSent = false;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public ScheduledEmail() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public String getRecipientEmail() { return recipientEmail; }
    public void setRecipientEmail(String recipientEmail) { this.recipientEmail = recipientEmail; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getBody() { return body; }
    public void setBody(String body) { this.body = body; }

    public LocalDateTime getSendTime() { return sendTime; }
    public void setSendTime(LocalDateTime sendTime) { this.sendTime = sendTime; }

    public boolean isRecurring() { return isRecurring != null ? isRecurring : false; }
    public void setRecurring(boolean recurring) { isRecurring = recurring; }

    public boolean isSent() { return isSent != null ? isSent : false; }
    public void setSent(boolean sent) { isSent = sent; }

    public LocalDateTime getCreatedAt() { return createdAt; }
}
