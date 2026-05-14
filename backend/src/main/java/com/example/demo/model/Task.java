package com.example.demo.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tasks")
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String category; // Health, Education, Work, Personal

    @Column(nullable = false)
    private String priority; // High, Medium, Low

    @Column(name = "is_completed")
    private Boolean isCompleted = false;

    @Column(name = "due_date")
    private LocalDateTime dueDate;

    @Column(name = "reminder_enabled")
    private Boolean reminderEnabled = false;

    @Column(name = "estimated_minutes")
    private Integer estimatedMinutes;

    @Column(name = "actual_minutes")
    private Integer actualMinutes;

    @Column(name = "is_daily")
    private Boolean isDaily = false;

    @Column(name = "is_scheduled")
    private Boolean isScheduled = false;

    @Column(name = "scheduled_time")
    private String scheduledTime; // For daily tasks (e.g. "09:00")

    @Column(name = "reminder_time")
    private LocalDateTime reminderTime;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public Task() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    public boolean isCompleted() { return isCompleted != null ? isCompleted : false; }
    public void setCompleted(boolean completed) { isCompleted = completed; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getDueDate() { return dueDate; }
    public void setDueDate(LocalDateTime dueDate) { this.dueDate = dueDate; }

    public boolean isReminderEnabled() { return reminderEnabled != null ? reminderEnabled : false; }
    public void setReminderEnabled(boolean reminderEnabled) { this.reminderEnabled = reminderEnabled; }

    public boolean isDaily() { return isDaily != null ? isDaily : false; }
    public void setDaily(boolean daily) { isDaily = daily; }

    public boolean isScheduled() { return isScheduled != null ? isScheduled : false; }
    public void setScheduled(boolean scheduled) { isScheduled = scheduled; }

    public String getScheduledTime() { return scheduledTime; }
    public void setScheduledTime(String scheduledTime) { this.scheduledTime = scheduledTime; }

    public LocalDateTime getReminderTime() { return reminderTime; }
    public void setReminderTime(LocalDateTime reminderTime) { this.reminderTime = reminderTime; }

    public Integer getEstimatedMinutes() { return estimatedMinutes; }
    public void setEstimatedMinutes(Integer estimatedMinutes) { this.estimatedMinutes = estimatedMinutes; }

    public Integer getActualMinutes() { return actualMinutes; }
    public void setActualMinutes(Integer actualMinutes) { this.actualMinutes = actualMinutes; }
}
