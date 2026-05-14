package com.example.demo.repository;

import com.example.demo.model.BehaviorLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BehaviorLogRepository extends JpaRepository<BehaviorLog, Long> {
    List<BehaviorLog> findByUserEmail(String userEmail);
    List<BehaviorLog> findByTaskId(Long taskId);
}
