package com.example.demo.repository;

import com.example.demo.model.ScheduledEmail;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ScheduledEmailRepository extends JpaRepository<ScheduledEmail, Long> {
    List<ScheduledEmail> findByIsSentFalseAndSendTimeBefore(LocalDateTime time);
    List<ScheduledEmail> findByUserEmail(String userEmail);
}
