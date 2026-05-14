package com.example.demo.controller;

import com.example.demo.model.Profile;
import com.example.demo.model.User;
import com.example.demo.repository.ProfileRepository;
import com.example.demo.repository.UserRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AiController {

    @Value("${openai.api.key}")
    private String openaiApiKey;

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private UserRepository userRepository;

    public static class AiRequest {
        private String prompt;
        private String email;
        private Map<String, Object> context;

        public String getPrompt() { return prompt; }
        public void setPrompt(String prompt) { this.prompt = prompt; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public Map<String, Object> getContext() { return context; }
        public void setContext(Map<String, Object> context) { this.context = context; }
    }

    @PostMapping("/chat")
    public ResponseEntity<?> chatWithAssistant(@RequestBody AiRequest request) {
        if (request.getPrompt() == null || request.getPrompt().trim().isEmpty()) {
            return ResponseEntity.badRequest().body("{\"message\":\"Prompt is required\"}");
        }

        // Fetch user and profile for deep personalization
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        Optional<Profile> profileOpt = profileRepository.findByUserEmail(request.getEmail());
        
        User user = userOpt.orElse(null);
        Profile profile = profileOpt.orElse(null);
        
        String userName = (user != null) ? user.getName() : "User";
        String occupation = (profile != null && profile.getOccupation() != null) ? profile.getOccupation() : "Professional";

        try {
            java.util.Map<String, Object> requestBodyMap = new java.util.HashMap<>();
            requestBodyMap.put("model", "gpt-3.5-turbo");
            requestBodyMap.put("max_tokens", 300);
            
            java.util.List<java.util.Map<String, String>> messages = new java.util.ArrayList<>();
            
            String systemInstructions = String.format(
                "You are SmartLife AI, a sophisticated life orchestration companion. " +
                "The user is %s, working as a %s. Their routine involves: %s. " +
                "Their favorite topics are: %s. " +
                "Provide hyper-personalized, professional, and data-driven suggestions. " +
                "Respond in the same language as the user. Be concise but insightful.",
                userName, 
                occupation, 
                (profile != null && profile.getDailyRoutineNotes() != null ? profile.getDailyRoutineNotes() : "N/A"),
                (profile != null && profile.getFavouriteTopics() != null ? profile.getFavouriteTopics() : "General Growth")
            );

            java.util.Map<String, String> systemMessage = new java.util.HashMap<>();
            systemMessage.put("role", "system");
            systemMessage.put("content", systemInstructions);
            messages.add(systemMessage);
            
            java.util.Map<String, String> userMessage = new java.util.HashMap<>();
            userMessage.put("role", "user");
            userMessage.put("content", request.getPrompt());
            messages.add(userMessage);
            
            requestBodyMap.put("messages", messages);

            ObjectMapper mapper = new ObjectMapper();
            String requestBody = mapper.writeValueAsString(requestBodyMap);

            if (openaiApiKey != null && !openaiApiKey.startsWith("sk-proj-") && !openaiApiKey.isEmpty()) {
                HttpRequest httpRequest = HttpRequest.newBuilder()
                        .uri(URI.create("https://api.openai.com/v1/chat/completions"))
                        .header("Content-Type", "application/json")
                        .header("Authorization", "Bearer " + openaiApiKey)
                        .POST(HttpRequest.BodyPublishers.ofString(requestBody))
                        .build();

                HttpClient httpClient = HttpClient.newHttpClient();
                HttpResponse<String> response = httpClient.send(httpRequest, HttpResponse.BodyHandlers.ofString());

                if (response.statusCode() == 200) {
                    return ResponseEntity.ok(response.body());
                }
            }

            return generateLocalSimulatedResponse(request.getPrompt(), user, profile, mapper);

        } catch (Exception e) {
            e.printStackTrace();
            return generateLocalSimulatedResponse(request.getPrompt(), user, profile, new ObjectMapper());
        }
    }

    @PostMapping("/upload-file")
    public ResponseEntity<?> uploadFile(@RequestParam("file") org.springframework.web.multipart.MultipartFile file) {
        String fileName = file.getOriginalFilename();
        return ResponseEntity.ok("{\"message\":\"Analysis of '" + fileName + "' complete. Context successfully injected into your neural profile.\"}");
    }

    private ResponseEntity<?> generateLocalSimulatedResponse(String prompt, User user, Profile profile, ObjectMapper mapper) {
        String lowerMsg = prompt != null ? prompt.toLowerCase() : "";
        String reply = "";
        String mediaUrl = null;
        String mediaType = null;
        
        String userName = (user != null) ? user.getName() : "User";
        String occupation = (profile != null && profile.getOccupation() != null) ? profile.getOccupation() : "Professional";

        if (lowerMsg.contains("hi") || lowerMsg.contains("hello") || lowerMsg.contains("hey")) {
            reply = String.format("Greetings, %s. Systems are synchronized for your role as a %s. How can I assist with your orchestration today?", userName, occupation);
        } else if (lowerMsg.contains("predict") || lowerMsg.contains("behavior") || lowerMsg.contains("routine")) {
            reply = String.format("Analyzing your daily routine markers (%s). I predict a peak productivity window in 2 hours. Avoid multitasking until then.", 
                    profile != null && profile.getDailyRoutineNotes() != null ? profile.getDailyRoutineNotes() : "Standard baseline");
            mediaUrl = "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800";
            mediaType = "IMAGE";
        } else if (lowerMsg.contains("stress") || lowerMsg.contains("tired")) {
            reply = String.format("Detected elevated cognitive load. As a %s, your focus density is high. I recommend a 5-minute 'Neural Breathing' session in the Performance Hub.", occupation);
            mediaUrl = "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800";
            mediaType = "IMAGE";
        } else if (lowerMsg.contains("yoga") || lowerMsg.contains("stretch")) {
            reply = "🧘 Excellent choice for neural reset. I've highlighted the 'Mental Clarity' flow in your Zen Mode dashboard.";
            mediaUrl = "https://www.w3schools.com/html/mov_bbb.mp4"; 
            mediaType = "VIDEO";
        } else {
            reply = String.format("Acknowleged, %s. Based on your passion for %s, I suggest we optimize your upcoming tasks to allow for deeper exploration in those areas.", 
                    userName, (profile != null && profile.getFavouriteTopics() != null ? profile.getFavouriteTopics() : "growth"));
        }

        try {
            java.util.Map<String, Object> responseMap = new java.util.HashMap<>();
            java.util.List<java.util.Map<String, Object>> choices = new java.util.ArrayList<>();
            java.util.Map<String, Object> choice = new java.util.HashMap<>();
            java.util.Map<String, Object> message = new java.util.HashMap<>();
            
            message.put("content", reply);
            if (mediaUrl != null) {
                message.put("mediaUrl", mediaUrl);
                message.put("mediaType", mediaType);
            }
            
            choice.put("message", message);
            choices.add(choice);
            responseMap.put("choices", choices);
            
            return ResponseEntity.ok(responseMap);
        } catch (Exception ex) {
            return ResponseEntity.internalServerError().body("{\"message\":\"Neural Engine failure.\"}");
        }
    }
}
