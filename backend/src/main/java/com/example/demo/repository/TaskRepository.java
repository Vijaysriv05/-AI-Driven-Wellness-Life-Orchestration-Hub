package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.model.Task;
import java.time.LocalDateTime;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUserEmail(String userEmail);
    List<Task> findByUserEmailOrderByCreatedAtDesc(String userEmail);
    
    // Neural Scheduler Queries
    List<Task> findByReminderEnabledTrueAndIsCompletedFalseAndReminderTimeBefore(LocalDateTime now);
    List<Task> findByUserEmailAndIsDailyTrue(String userEmail);
}
