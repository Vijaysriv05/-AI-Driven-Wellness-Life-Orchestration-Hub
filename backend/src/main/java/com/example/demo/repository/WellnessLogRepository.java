package com.example.demo.repository;

import com.example.demo.model.WellnessLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.time.LocalDate;

public interface WellnessLogRepository extends JpaRepository<WellnessLog, Long> {
    List<WellnessLog> findByUserEmail(String userEmail);
    Optional<WellnessLog> findByUserEmailAndLogDate(String userEmail, LocalDate logDate);
}
