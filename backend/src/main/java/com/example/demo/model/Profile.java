package com.example.demo.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "user_profiles")
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String userEmail;

    private String wakeTime;
    private String gymTime;
    private String relaxationTime;
    private String sleepGoal;
    private Double waterGoal;
    private String foodHabits;
    
    // Expanded data points for real predictive analysis
    private String occupation;
    private String favouriteTopics;
    private String dailyRoutineNotes;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    public Profile() {}

    public Profile(String userEmail) {
        this.userEmail = userEmail;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }
    public String getWakeTime() { return wakeTime; }
    public void setWakeTime(String wakeTime) { this.wakeTime = wakeTime; }
    public String getGymTime() { return gymTime; }
    public void setGymTime(String gymTime) { this.gymTime = gymTime; }
    public String getRelaxationTime() { return relaxationTime; }
    public void setRelaxationTime(String relaxationTime) { this.relaxationTime = relaxationTime; }
    public String getSleepGoal() { return sleepGoal; }
    public void setSleepGoal(String sleepGoal) { this.sleepGoal = sleepGoal; }
    public Double getWaterGoal() { return waterGoal; }
    public void setWaterGoal(Double waterGoal) { this.waterGoal = waterGoal; }
    public String getFoodHabits() { return foodHabits; }
    public void setFoodHabits(String foodHabits) { this.foodHabits = foodHabits; }
    public String getOccupation() { return occupation; }
    public void setOccupation(String occupation) { this.occupation = occupation; }
    public String getFavouriteTopics() { return favouriteTopics; }
    public void setFavouriteTopics(String favouriteTopics) { this.favouriteTopics = favouriteTopics; }
    public String getDailyRoutineNotes() { return dailyRoutineNotes; }
    public void setDailyRoutineNotes(String dailyRoutineNotes) { this.dailyRoutineNotes = dailyRoutineNotes; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
