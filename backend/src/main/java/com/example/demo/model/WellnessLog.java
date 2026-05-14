package com.example.demo.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "wellness_logs")
public class WellnessLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(nullable = false)
    private LocalDate logDate;

    @Column(name = "sleep_hours")
    private Double sleepHours;

    @Column(name = "mood")
    private String mood; // HAPPY, NEUTRAL, STRESSED

    @Column(name = "energy_level")
    private String energyLevel; // LOW, MEDIUM, HIGH

    @Column(name = "screen_time")
    private Double screenTime;

    @Column(name = "water_intake")
    private Double waterIntake;

    @Column(name = "exercise_minutes")
    private Integer exerciseMinutes;

    @Column(name = "stress_level")
    private Integer stressLevel; // 1-10

    public WellnessLog() {}

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }
    public LocalDate getLogDate() { return logDate; }
    public void setLogDate(LocalDate logDate) { this.logDate = logDate; }
    public Double getSleepHours() { return sleepHours; }
    public void setSleepHours(Double sleepHours) { this.sleepHours = sleepHours; }
    public String getMood() { return mood; }
    public void setMood(String mood) { this.mood = mood; }
    public String getEnergyLevel() { return energyLevel; }
    public void setEnergyLevel(String energyLevel) { this.energyLevel = energyLevel; }
    public Double getScreenTime() { return screenTime; }
    public void setScreenTime(Double screenTime) { this.screenTime = screenTime; }
    public Double getWaterIntake() { return waterIntake; }
    public void setWaterIntake(Double waterIntake) { this.waterIntake = waterIntake; }
    public Integer getExerciseMinutes() { return exerciseMinutes; }
    public void setExerciseMinutes(Integer exerciseMinutes) { this.exerciseMinutes = exerciseMinutes; }
    public Integer getStressLevel() { return stressLevel; }
    public void setStressLevel(Integer stressLevel) { this.stressLevel = stressLevel; }
}
