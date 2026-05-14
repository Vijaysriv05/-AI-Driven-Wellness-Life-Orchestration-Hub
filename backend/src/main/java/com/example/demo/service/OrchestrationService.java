package com.example.demo.service;

import com.example.demo.model.*;
import com.example.demo.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class OrchestrationService {

    @Autowired
    private WellnessLogRepository wellnessLogRepository;

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private ProfileRepository profileRepository;

    public Map<String, Object> getPredictions(String email) {
        Map<String, Object> predictions = new HashMap<>();
        List<WellnessLog> logs = wellnessLogRepository.findByUserEmail(email);
        List<Task> tasks = taskRepository.findByUserEmail(email);
        Optional<Profile> profileOpt = profileRepository.findByUserEmail(email);

        // 1. Stress Prediction
        double avgSleep = logs.stream().filter(l -> l.getSleepHours() != null).mapToDouble(WellnessLog::getSleepHours).average().orElse(7.0);
        double avgScreen = logs.stream().filter(l -> l.getScreenTime() != null).mapToDouble(WellnessLog::getScreenTime).average().orElse(4.0);
        
        String stressPrediction = "LOW";
        int stressScore = 2;
        
        // Use profile data if available
        if (profileOpt.isPresent()) {
            Profile p = profileOpt.get();
            double sleepGoal = p.getSleepGoal() != null ? Double.parseDouble(p.getSleepGoal().split(" ")[0]) : 8.0;
            if (avgSleep < (sleepGoal - 2) && avgScreen > 6) { stressPrediction = "HIGH"; stressScore = 9; }
            else if (avgSleep < (sleepGoal - 1) || avgScreen > 5) { stressPrediction = "MEDIUM"; stressScore = 5; }
        } else {
            if (avgSleep < 6 && avgScreen > 6) { stressPrediction = "HIGH"; stressScore = 8; }
            else if (avgSleep < 7 || avgScreen > 5) { stressPrediction = "MEDIUM"; stressScore = 5; }
        }
        
        predictions.put("stressPrediction", stressPrediction);
        predictions.put("stressScore", stressScore);

        // 2. Burnout Risk
        long highPriorityTasks = tasks.stream()
                .filter(t -> "High".equalsIgnoreCase(t.getPriority()) && !t.isCompleted()).count();
        String burnoutRisk = "MINIMAL";
        if (highPriorityTasks > 5 && avgSleep < 6) burnoutRisk = "CRITICAL";
        else if (highPriorityTasks > 3) burnoutRisk = "ELEVATED";
        
        predictions.put("burnoutRisk", burnoutRisk);

        // 3. Focus Score (0-100)
        long completed = tasks.stream().filter(Task::isCompleted).count();
        double completionRate = tasks.isEmpty() ? 0 : (double) completed / tasks.size() * 100;
        double sleepBonus = Math.min(avgSleep / 8.0, 1.0) * 30;
        int focusScore = (int) Math.min(100, Math.round(completionRate * 0.7 + sleepBonus));
        predictions.put("focusScore", focusScore);

        // 4. Points & Streak (Real Data)
        int points = (int) (completed * 10 + logs.size() * 5);
        predictions.put("points", points);
        
        // Simple streak calculation (consecutive days with logs or completions)
        Set<LocalDate> activityDates = new HashSet<>();
        logs.forEach(l -> {
            if (l.getLogDate() != null) activityDates.add(l.getLogDate());
        });
        tasks.stream().filter(Task::isCompleted).forEach(t -> {
            if (t.getCreatedAt() != null) activityDates.add(t.getCreatedAt().toLocalDate());
        });
        
        int streak = 0;
        LocalDate checkDate = LocalDate.now();
        while (activityDates.contains(checkDate)) {
            streak++;
            checkDate = checkDate.minusDays(1);
        }
        predictions.put("streak", streak);
        predictions.put("aiLevel", points < 100 ? 1 : points < 500 ? 2 : 3);

        // 5. Fatigue Level
        double sleepDeficit = Math.max(0, 7 - avgSleep);
        String fatigueLevel = "LOW";
        int fatigueScore = 2;
        if (avgScreen > 8 || sleepDeficit > 2) { fatigueLevel = "HIGH"; fatigueScore = 8; }
        else if (avgScreen > 5 || sleepDeficit > 1) { fatigueLevel = "MODERATE"; fatigueScore = 5; }
        predictions.put("fatigueLevel", fatigueLevel);
        predictions.put("fatigueScore", fatigueScore);

        // 6. Best Focus Time
        if (profileOpt.isPresent() && profileOpt.get().getWakeTime() != null) {
            String wake = profileOpt.get().getWakeTime();
            predictions.put("bestFocusTime", wake + " - " + "12:00 PM"); // Simplified
        } else {
            predictions.put("bestFocusTime", avgSleep >= 7 ? "09:00 AM - 11:30 AM" : "10:00 AM - 12:00 PM");
        }
        
        predictions.put("productivityScore", Math.round(completionRate));

        // 7. Daily Efficiency
        LocalDate today = LocalDate.now();
        long todayTasks = tasks.stream().filter(t -> t.getCreatedAt() != null && t.getCreatedAt().toLocalDate().equals(today)).count();
        long todayCompleted = tasks.stream().filter(t -> t.isCompleted() && t.getCreatedAt() != null && t.getCreatedAt().toLocalDate().equals(today)).count();
        double dailyEfficiency = todayTasks == 0 ? 0 : Math.round((double) todayCompleted / todayTasks * 100);
        predictions.put("dailyEfficiency", dailyEfficiency);

        // 8. AI Alerts
        List<Map<String, String>> alerts = new ArrayList<>();
        // ... (Alert logic same as before, but keeping it concise)
        if (avgScreen > 6) {
            Map<String, String> alert = new HashMap<>();
            alert.put("type", "OVERWORK"); alert.put("severity", "WARNING");
            alert.put("message", "Screen time averaging " + Math.round(avgScreen) + "h/day.");
            alerts.add(alert);
        }
        predictions.put("alerts", alerts);

        // 9. AI Recommendations
        List<String> recommendations = new ArrayList<>();
        if (profileOpt.isPresent()) {
            Profile p = profileOpt.get();
            if (p.getGymTime() != null && !p.getGymTime().isEmpty()) {
                recommendations.add("Don't forget your scheduled gym session at " + p.getGymTime() + " to maintain peak vitality.");
            }
        }
        if (stressScore > 5) recommendations.add("Your stress is elevated. Try a breathing exercise.");
        if (recommendations.isEmpty()) recommendations.add("You're doing great!");
        predictions.put("recommendations", recommendations);

        // 10. Behavior Analysis
        Map<String, Object> behavior = new HashMap<>();
        behavior.put("totalTasks", tasks.size());
        behavior.put("completedTasks", completed);
        behavior.put("completionRate", Math.round(completionRate));
        behavior.put("highPriorityPending", highPriorityTasks);
        predictions.put("behavior", behavior);

        // 11. Daily Delta Report (Vitals Comparison)
        Optional<WellnessLog> todayLogOpt = logs.stream()
                .filter(l -> l.getLogDate() != null && l.getLogDate().equals(today))
                .findFirst();
        
        if (todayLogOpt.isPresent()) {
            WellnessLog todayLog = todayLogOpt.get();
            List<WellnessLog> historicalLogs = logs.stream()
                    .filter(l -> l.getLogDate() != null && !l.getLogDate().equals(today))
                    .collect(Collectors.toList());
            
            if (!historicalLogs.isEmpty()) {
                double histSleep = historicalLogs.stream().filter(l -> l.getSleepHours() != null).mapToDouble(WellnessLog::getSleepHours).average().orElse(7.0);
                double histWater = historicalLogs.stream().filter(l -> l.getWaterIntake() != null).mapToDouble(WellnessLog::getWaterIntake).average().orElse(2.0);
                double histScreen = historicalLogs.stream().filter(l -> l.getScreenTime() != null).mapToDouble(WellnessLog::getScreenTime).average().orElse(4.0);
                
                StringBuilder report = new StringBuilder("NEURAL SYNC REPORT: ");
                if (todayLog.getWaterIntake() < histWater) {
                    report.append(String.format("Critical Dehydration — You missed %.1fL compared to your baseline. ", histWater - todayLog.getWaterIntake()));
                }
                if (todayLog.getSleepHours() < histSleep) {
                    report.append(String.format("Sleep Deficit — You are %.1f hours behind your recovery average. ", histSleep - todayLog.getSleepHours()));
                }
                if (todayLog.getScreenTime() > histScreen) {
                    report.append(String.format("Stimulus Overload — Screen time is %.1f hours above normal. ", todayLog.getScreenTime() - histScreen));
                }
                if (report.length() == 20) report.append("Systems Synchronized. All vitals matching historical benchmarks.");
                predictions.put("dailyDeltaReport", report.toString());
            } else {
                predictions.put("dailyDeltaReport", "Initializing Baseline — Log 2-3 more days for predictive report.");
            }
        } else {
            predictions.put("dailyDeltaReport", "Awaiting Daily Ingestion — Synchronize your vitals to generate report.");
        }

        return predictions;
    }

    public List<Task> getRecommendations(String email) {
        List<Task> allTasks = taskRepository.findByUserEmail(email);
        return allTasks.stream()
                .filter(t -> !t.isCompleted())
                .sorted(Comparator.comparing(Task::getPriority).reversed())
                .limit(3)
                .collect(Collectors.toList());
    }
}
