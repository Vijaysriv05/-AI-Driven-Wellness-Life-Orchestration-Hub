package com.example.demo.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "behavior_logs")
public class BehaviorLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(name = "task_id")
    private Long taskId;

    @Column(name = "log_time")
    private LocalDateTime logTime = LocalDateTime.now();

    @Column(name = "focus_duration")
    private Integer focusDuration; // minutes

    @Column(name = "break_duration")
    private Integer breakDuration; // minutes

    @Column(name = "status")
    private String status; // COMPLETED, SKIPPED

    public BehaviorLog() {}

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }
    public Long getTaskId() { return taskId; }
    public void setTaskId(Long taskId) { this.taskId = taskId; }
    public LocalDateTime getLogTime() { return logTime; }
    public void setLogTime(LocalDateTime logTime) { this.logTime = logTime; }
    public Integer getFocusDuration() { return focusDuration; }
    public void setFocusDuration(Integer focusDuration) { this.focusDuration = focusDuration; }
    public Integer getBreakDuration() { return breakDuration; }
    public void setBreakDuration(Integer breakDuration) { this.breakDuration = breakDuration; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
