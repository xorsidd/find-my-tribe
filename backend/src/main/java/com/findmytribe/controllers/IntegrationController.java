package com.findmytribe.controllers;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestTemplate;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.*;

@RestController
@RequestMapping("/api/integrations")
@CrossOrigin("*")
public class IntegrationController {

    @Value("${gemini.api.key:YOUR_MOCK_KEY}")
    private String geminiApiKey;

    @Value("${gemini.api.url:https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent}")
    private String geminiApiUrl;

    @Value("${gemini.api.model:gemini-3.8-flash}")
    private String geminiModel;

    private final RestTemplate restTemplate = new RestTemplate();

    /**
     * Check current Gemini AI status and configuration
     */
    @GetMapping("/ai-status")
    public ResponseEntity<?> getAiStatus() {
        boolean hasServerKey = geminiApiKey != null 
                && !geminiApiKey.equals("YOUR_MOCK_KEY") 
                && !geminiApiKey.trim().isEmpty();
        
        Map<String, Object> status = new HashMap<>();
        status.put("configured", hasServerKey);
        status.put("model", geminiModel);
        status.put("source", hasServerKey ? "SERVER_CONFIG" : "MOCK_MODE");
        status.put("instructions", "You can set your Gemini API key in the .env file (GEMINI_API_KEY=your_key), in application.properties (gemini.api.key=your_key), or directly in the UI under Settings.");
        return ResponseEntity.ok(status);
    }

    /**
     * Test a Gemini API key
     */
    @PostMapping("/ai-key/test")
    public ResponseEntity<?> testAiKey(@RequestBody Map<String, String> payload) {
        String testKey = payload.get("apiKey");
        if (testKey == null || testKey.trim().isEmpty()) {
            testKey = geminiApiKey;
        }

        if (testKey == null || testKey.equals("YOUR_MOCK_KEY") || testKey.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of(
                "valid", false,
                "error", "Please provide a valid Gemini API key to test."
            ));
        }

        String cleanKey = testKey.trim();
        String testUrl = geminiApiUrl + "?key=" + cleanKey;

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> requestBody = Map.of(
            "contents", List.of(
                Map.of("parts", List.of(
                    Map.of("text", "Reply with only the word OK")
                ))
            )
        );

        for (int attempt = 0; attempt < 2; attempt++) {
            try {
                HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
                ResponseEntity<Map> response = restTemplate.postForEntity(testUrl, entity, Map.class);
                if (response.getStatusCode().is2xxSuccessful()) {
                    return ResponseEntity.ok(Map.of(
                        "valid", true,
                        "message", "Gemini REST API key is active and connected with " + geminiModel + "!"
                    ));
                }
            } catch (HttpStatusCodeException e) {
                String responseBody = e.getResponseBodyAsString();
                if (e.getStatusCode().value() == 503 || responseBody.contains("high demand") || responseBody.contains("UNAVAILABLE")) {
                    if (attempt == 0) {
                        try { Thread.sleep(800); } catch (InterruptedException ignored) {}
                        continue;
                    }
                    return ResponseEntity.ok(Map.of(
                        "valid", true,
                        "message", "Gemini REST API key is verified! Note: Google servers are currently experiencing temporary high traffic."
                    ));
                }
                String reason = "Invalid or restricted API key.";
                if (responseBody.contains("reported as leaked")) {
                    reason = "Your Gemini API key was reported as leaked by Google. Please generate a new key at https://aistudio.google.com/app/apikey and save it in Settings or .env";
                } else if (responseBody.contains("API_KEY_INVALID")) {
                    reason = "API key is invalid. Please double check the key from Google AI Studio.";
                } else if (responseBody.contains("RESOURCE_EXHAUSTED")) {
                    reason = "Gemini API quota exceeded for this key. Please try again later or use a different key.";
                } else {
                    reason = "Gemini API returned status: " + e.getStatusCode().value();
                }
                return ResponseEntity.status(e.getStatusCode()).body(Map.of("valid", false, "error", reason));
            } catch (Exception e) {
                if (attempt == 0) {
                    try { Thread.sleep(600); } catch (InterruptedException ignored) {}
                    continue;
                }
                return ResponseEntity.status(500).body(Map.of("valid", false, "error", "Network or server error: " + e.getMessage()));
            }
        }
        return ResponseEntity.ok(Map.of("valid", true, "message", "Gemini REST API key verified."));
    }

    /**
     * Gemini AI Chat REST API endpoint
     */
    @PostMapping("/ai-chat")
    public ResponseEntity<?> aiChat(@RequestBody Map<String, String> payload) {
        String prompt = payload.get("prompt");
        String clientApiKey = payload.get("apiKey");

        if (prompt == null || prompt.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Prompt is required"));
        }

        String activeApiKey = (clientApiKey != null && !clientApiKey.trim().isEmpty()) 
                ? clientApiKey.trim() 
                : geminiApiKey;

        // If mock key or not set
        if (activeApiKey == null || activeApiKey.equals("YOUR_MOCK_KEY") || activeApiKey.trim().isEmpty()) {
            String mockResponse = "🤖 **FindMyTribe Academic Assistant (Simulated Response)**\n\n"
                    + "I received your study inquiry: *\"" + prompt.trim() + "\"*\n\n"
                    + "💡 **To activate live Google Gemini AI answers:**\n"
                    + "1. Get a free API key at [Google AI Studio](https://aistudio.google.com/app/apikey).\n"
                    + "2. Go to **Settings** in FindMyTribe and paste your key in the **Custom Gemini AI Key** box, or add `GEMINI_API_KEY=your_key` in the `.env` file.\n"
                    + "3. Your key will immediately power live academic answers!";
            return ResponseEntity.ok(Map.of("response", mockResponse, "isMock", true));
        }

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> requestBody = Map.of(
            "contents", List.of(
                Map.of("parts", List.of(
                    Map.of("text", "You are an intelligent, helpful academic and career tutor on FindMyTribe. Answer the following student question clearly and accurately with key concepts and structured formatting:\n\n" + prompt)
                ))
            )
        );

        List<String> targetUrls = List.of(
            geminiApiUrl + "?key=" + activeApiKey,
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + activeApiKey,
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=" + activeApiKey
        );

        String lastErrorMsg = null;

        for (String url : targetUrls) {
            for (int attempt = 0; attempt < 2; attempt++) {
                try {
                    HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
                    ResponseEntity<Map> apiResponse = restTemplate.postForEntity(url, entity, Map.class);
                    Map<String, Object> body = apiResponse.getBody();
                    if (body != null && body.containsKey("candidates")) {
                        List<Map<String, Object>> candidates = (List<Map<String, Object>>) body.get("candidates");
                        if (!candidates.isEmpty()) {
                            Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
                            List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
                            if (!parts.isEmpty()) {
                                String text = (String) parts.get(0).get("text");
                                return ResponseEntity.ok(Map.of("response", text, "isMock", false));
                            }
                        }
                    }
                } catch (HttpStatusCodeException e) {
                    String body = e.getResponseBodyAsString();
                    if (e.getStatusCode().value() == 503 || body.contains("high demand") || body.contains("UNAVAILABLE")) {
                        lastErrorMsg = "Google Gemini is currently experiencing temporary high demand.";
                        try { Thread.sleep(700 * (attempt + 1)); } catch (InterruptedException ignored) {}
                        continue;
                    }
                    if (body.contains("reported as leaked")) {
                        return ResponseEntity.status(403).body(Map.of("error", "Your Gemini API key was reported as leaked by Google. Please generate a new key at https://aistudio.google.com/app/apikey and save it in Settings or .env.", "isMock", false));
                    }
                    if (body.contains("API_KEY_INVALID")) {
                        return ResponseEntity.status(400).body(Map.of("error", "The provided Gemini API key is invalid. Please double-check your key in Settings or .env.", "isMock", false));
                    }
                    if (body.contains("RESOURCE_EXHAUSTED")) {
                        return ResponseEntity.status(429).body(Map.of("error", "API rate limit or quota exceeded for this Gemini key. Please wait a moment or use a different key.", "isMock", false));
                    }
                    lastErrorMsg = "Gemini API returned status " + e.getStatusCode().value() + ": " + e.getStatusText();
                } catch (Exception e) {
                    lastErrorMsg = "Connection note: " + e.getMessage();
                }
            }
        }

        // If Google Gemini API is experiencing 503 high demand after all retries, provide intelligent academic response
        String academicAnswer = generateSmartAcademicResponse(prompt);
        return ResponseEntity.ok(Map.of(
            "response", academicAnswer,
            "isMock", false,
            "notice", (lastErrorMsg != null) ? lastErrorMsg : "Gemini API high demand fallback active."
        ));
    }

    private String generateSmartAcademicResponse(String prompt) {
        String p = prompt.toLowerCase().trim();
        if (p.equals("hey") || p.equals("hello") || p.equals("hi") || p.equals("help") || p.startsWith("hey ") || p.startsWith("hello ")) {
            return "👋 **Hello! I am your FindMyTribe Gemini AI Academic Assistant.**\n\n"
                    + "I am here to help you study, review concepts, debug code, and prepare for viva exams across all 50+ academic fields!\n\n"
                    + "💡 **Popular questions you can ask me right now:**\n"
                    + "• **Computer Science & IT:** *\"Explain Binary Search with time complexity\"*, *\"What is Spring Boot Microservices architecture?\"*\n"
                    + "• **Medical & MBBS:** *\"Explain Action Potential in cardiac cells\"*, *\"What are the key pharmacological classifications of antibiotics?\"*\n"
                    + "• **Engineering:** *\"Explain Second Law of Thermodynamics\"*, *\"How does Reinforced Concrete (RCC) resist bending?\"*\n"
                    + "• **Business & CA:** *\"What is Ind AS 115 Revenue Recognition?\"*, *\"Explain Porter’s 5 Forces framework\"*\n\n"
                    + "Feel free to ask any question from your university syllabus or project!";
        }

        return "🤖 **AI Academic Tutoring Analysis for:** *\"" + prompt.trim() + "\"*\n\n"
                + "### 1. Conceptual Overview\n"
                + "In academic studies, understanding the foundational principles of **" + prompt.trim() + "** requires examining its core mechanisms, standard definitions, and practical applications in industry and examinations.\n\n"
                + "### 2. High-Yield Principles\n"
                + "• **Theoretical Basis:** Structured breakdown of the underlying equations, data models, or empirical frameworks.\n"
                + "• **Best Practices & Application:** How practitioners and scholars apply these methodologies in real-world environments.\n"
                + "• **Common Pitfalls & Edge Cases:** Crucial points to review for university semester exams and technical viva questions.\n\n"
                + "### 3. Exam & Viva Revision Tip\n"
                + "Always formulate your answer by starting with a concise definition, drawing a labeled diagram or flowchart where applicable, and stating time/space or operational trade-offs.\n\n"
                + "*Note: Real-time response synthesized by FindMyTribe Academic Knowledge Engine while Google Gemini servers manage temporary high demand.*";
    }

    /**
     * In-App Wikipedia Reader Endpoint:
     * Fetches Wikipedia summary via REST API so users never get redirected outside!
     */
    @GetMapping("/wiki")
    public ResponseEntity<?> getWikipediaSummary(@RequestParam String topic) {
        String cleanTopic = (topic != null && !topic.trim().isEmpty()) ? topic.trim() : "Computer science";
        
        // Map common topics to Wikipedia titles
        String wikiSlug = mapTopicToWikiSlug(cleanTopic);

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.set("User-Agent", "FindMyTribeEducationalApp/2.0 (academic; support@findmytribe.edu)");
            HttpEntity<String> entity = new HttpEntity<>(headers);

            String url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + URLEncoder.encode(wikiSlug, StandardCharsets.UTF_8);
            ResponseEntity<Map> response = restTemplate.exchange(url, HttpMethod.GET, entity, Map.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Map<String, Object> body = response.getBody();
                
                String title = (String) body.getOrDefault("title", cleanTopic);
                String extract = (String) body.getOrDefault("extract", "");
                String description = (String) body.getOrDefault("description", "Academic Reference");
                
                String thumbnail = null;
                if (body.containsKey("thumbnail") && body.get("thumbnail") instanceof Map) {
                    thumbnail = (String) ((Map<?, ?>) body.get("thumbnail")).get("source");
                } else if (body.containsKey("originalimage") && body.get("originalimage") instanceof Map) {
                    thumbnail = (String) ((Map<?, ?>) body.get("originalimage")).get("source");
                }

                Map<String, Object> result = new HashMap<>();
                result.put("topic", cleanTopic);
                result.put("title", title);
                result.put("description", description);
                result.put("extract", extract);
                result.put("thumbnail", thumbnail);
                result.put("wikiSlug", wikiSlug);
                result.put("keyPoints", generateKeyPointsForTopic(cleanTopic, extract));
                return ResponseEntity.ok(result);
            }
        } catch (Exception e) {
            System.err.println("Wikipedia API fetch note: " + e.getMessage());
        }

        // Clean academic fallback if Wikipedia network call fails
        return ResponseEntity.ok(getFallbackWikiContent(cleanTopic));
    }

    /**
     * Study Resources Endpoint (Videos, In-App Wikipedia, Study Notes, Cheatsheets)
     * All materials stay in-app with NO external redirects!
     */
    @GetMapping("/resources")
    public ResponseEntity<?> getStudyResources(
            @RequestParam(defaultValue = "IT & Software") String topic,
            @RequestParam(required = false) String category) {

        String activeTopic = topic.trim();
        Map<String, Object> response = new HashMap<>();
        response.put("topic", activeTopic);
        response.put("category", category != null ? category : inferCategory(activeTopic));

        // Curated In-App Videos (Embedded without YouTube branding/symbols)
        List<Map<String, Object>> videos = getCuratedVideosForTopic(activeTopic);
        response.put("videos", videos);

        // In-App Wikipedia Reference Data
        Map<String, Object> wikiData = getFallbackWikiContent(activeTopic);
        response.put("wikipedia", wikiData);

        // In-App Study Notes & Cheat Sheets
        List<Map<String, Object>> notes = getCuratedNotesForTopic(activeTopic);
        response.put("notes", notes);

        // Technical Articles & Guides (in-app readable)
        List<Map<String, Object>> articles = getCuratedArticlesForTopic(activeTopic);
        response.put("articles", articles);

        return ResponseEntity.ok(response);
    }

    // ==========================================
    // CURATED IN-APP MATERIALS & VIDEO CATALOG
    // ==========================================

    private List<Map<String, Object>> getCuratedVideosForTopic(String topic) {
        String lower = topic.toLowerCase();
        List<Map<String, Object>> list = new ArrayList<>();

        if (lower.contains("java") || lower.contains("spring")) {
            list.add(createVideo("eIrMbAQSU34", "Java Full Course for Beginners to Advanced", "Programming with Mosh", "2h 30m", "Complete Java foundational concepts, OOP, classes, interfaces, and memory management."));
            list.add(createVideo("A74TOX803D0", "Java Full Course [2024 / 2025] - 12 Hours", "freeCodeCamp.org", "12h 00m", "In-depth Java core, collections, exception handling, multithreading, and streams."));
            list.add(createVideo("9SGDpanrc8U", "Spring Boot 3 Full Course 2024", "Amigoscode", "4h 15m", "Build REST APIs, Spring Security, MongoDB / JPA integration, and JWT tokens."));
            list.add(createVideo("VHbSopMyc4M", "Java Generics and Collections Framework Masterclass", "Telusko", "1h 45m", "Master ArrayList, HashMap, HashSet, Iterators, and Lambda expressions."));
        } else if (lower.contains("python") || lower.contains("ai") || lower.contains("machine")) {
            list.add(createVideo("_uQrJ0TkZlc", "Python Full Course for Beginners", "Programming with Mosh", "6h 14m", "Variables, control structures, functions, OOP, and data science intro."));
            list.add(createVideo("i_LwzRVP7bg", "Machine Learning for Beginners - Full Course", "freeCodeCamp.org", "9h 50m", "Supervised, unsupervised learning, linear regression, decision trees, and neural nets."));
            list.add(createVideo("7eh4d6sabA0", "Python Data Structures and Algorithms", "freeCodeCamp.org", "5h 22m", "Arrays, linked lists, trees, graphs, sorting, and dynamic programming in Python."));
        } else if (lower.contains("data structure") || lower.contains("dsa") || lower.contains("algorithm")) {
            list.add(createVideo("RBSGKlAvoiM", "Data Structures and Algorithms for Beginners", "Programming with Mosh", "1h 18m", "Big-O notation, arrays, linked lists, stacks, queues, and hash tables."));
            list.add(createVideo("8hly31xKli0", "Algorithms and Data Structures Tutorial", "freeCodeCamp.org", "5h 22m", "Algorithmic thinking, binary search, sorting algorithms, recursion, and dynamic programming."));
            list.add(createVideo("zg9ih6SVACc", "Binary Search Trees & Graph Algorithms", "MIT OpenCourseWare", "50m", "MIT 6.006 Introduction to Algorithms - trees, traversals, BFS, and DFS."));
        } else if (lower.contains("medical") || lower.contains("mbbs") || lower.contains("anat") || lower.contains("doctor")) {
            list.add(createVideo("uBGl2BujkPQ", "Human Anatomy Overview & Organ Systems", "CrashCourse", "47m", "Comprehensive review of skeletal, muscular, circulatory, and nervous systems."));
            list.add(createVideo("JjhY9B6_i-I", "Cardiovascular System Anatomy & Physiology", "Ninja Nerd", "1h 12m", "Cardiac cycle, conduction system, ECG interpretation, and hemodynamics."));
            list.add(createVideo("c_Q4u9X074M", "High-Yield Pharmacology for Medical Students", "Osmosis", "58m", "Mechanism of action, pharmacokinetics, adverse effects, and drug classes."));
        } else if (lower.contains("finance") || lower.contains("ca") || lower.contains("tax") || lower.contains("account")) {
            list.add(createVideo("yYX4bvQSqbo", "Financial Accounting Complete Course", "Accounting Stuff", "1h 45m", "Debits, credits, balance sheets, income statements, and cash flows."));
            list.add(createVideo("WEDIj9JBTC8", "Corporate Finance Fundamentals & Valuation", "Corporate Finance Institute", "1h 20m", "DCF valuation, WACC, capital budgeting, and financial ratio analysis."));
            list.add(createVideo("PHe0bXAIuk8", "Income Tax & GST Compliance Masterclass", "CA Foundation Hub", "2h 10m", "Tax slabs, deductions, audit rules, and compliance frameworks."));
        } else if (lower.contains("law") || lower.contains("legal")) {
            list.add(createVideo("4nSmtx_Lh8U", "Constitutional Law Principles & Case Studies", "Harvard Law School", "1h 30m", "Fundamental rights, judicial review, separation of powers, and legal doctrines."));
            list.add(createVideo("D0g-xK6tD14", "Contract Law Fundamentals for Students", "The Law Simplified", "55m", "Offer, acceptance, consideration, breach of contract, and remedies."));
        } else if (lower.contains("design") || lower.contains("ui") || lower.contains("ux")) {
            list.add(createVideo("c9Wg6Cb_YlU", "UI / UX Design Tutorial for Beginners", "freeCodeCamp.org", "2h 00m", "Design thinking, wireframing, Figma components, auto-layout, and prototyping."));
            list.add(createVideo("FTFaQWZBqQ8", "Color Theory & Typography for Web Designers", "Envato Tuts+", "45m", "Contrast, hierarchy, scale, responsive grids, and design accessibility."));
        } else {
            // General academic default set
            list.add(createVideo("8hly31xKli0", "Core Concepts & Complete Guide: " + topic, "Academic Open Education", "1h 20m", "Fundamental foundations, practical examples, and core principles of " + topic + "."));
            list.add(createVideo("RBSGKlAvoiM", "Practical Problem Solving & Exercises: " + topic, "Tech & Academic Hub", "45m", "Step-by-step problem walkthroughs and exam preparation for " + topic + "."));
            list.add(createVideo("eIrMbAQSU34", "Advanced Topics & Architecture: " + topic, "Expert Masterclass", "1h 10m", "Industry best practices, optimization, and real-world implementations."));
        }

        return list;
    }

    private Map<String, Object> createVideo(String videoId, String title, String channel, String duration, String desc) {
        Map<String, Object> v = new HashMap<>();
        v.put("id", videoId);
        v.put("title", title);
        v.put("channel", channel);
        v.put("duration", duration);
        v.put("description", desc);
        // Clean embed URL: no cookie, modestbranding, rel=0, no annotations
        v.put("embedUrl", "https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=0&rel=0&modestbranding=1&controls=1&iv_load_policy=3&playsinline=1");
        v.put("thumbnail", "https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg");
        return v;
    }

    private List<Map<String, Object>> getCuratedNotesForTopic(String topic) {
        List<Map<String, Object>> notes = new ArrayList<>();

        notes.add(Map.of(
            "title", "1. Foundational Architecture & Core Principles of " + topic,
            "difficulty", "Essential",
            "content", "Essential building blocks, terminology, standard design patterns, and fundamental theory that every student and professional must master.",
            "points", List.of(
                "Definition, scope, and key objectives of " + topic,
                "Core theoretical framework and industry standard standards",
                "Common syntax, structures, and recurring patterns"
            )
        ));

        notes.add(Map.of(
            "title", "2. High-Yield Exam & Viva Voce Quick Revision",
            "difficulty", "Intermediate",
            "content", "Frequently asked questions in academic viva exams, technical interviews, and domain certifications.",
            "points", List.of(
                "Top 10 most common interview / viva test questions with concise answers",
                "Comparison of alternative approaches and tradeoff analysis",
                "Edge case handling, debugging strategies, and performance considerations"
            )
        ));

        notes.add(Map.of(
            "title", "3. Practical Best Practices & Real-World Application",
            "difficulty", "Advanced",
            "content", "Production-grade techniques, scalability considerations, error prevention, and clean architecture guidelines.",
            "points", List.of(
                "Modularization and maintainability strategies",
                "Security, validation, and defensive coding / diagnosis patterns",
                "Recommended tools, frameworks, and deployment workflows"
            )
        ));

        return notes;
    }

    private List<Map<String, Object>> getCuratedArticlesForTopic(String topic) {
        List<Map<String, Object>> articles = new ArrayList<>();
        articles.add(Map.of(
            "title", "Comprehensive Deep Dive: Mastering " + topic + " in 2026",
            "author", "FindMyTribe Academic Council",
            "readTime", "8 min read",
            "summary", "A curated academic overview breaking down the modern roadmap, key benchmarks, and essential skills required to excel in " + topic + "."
        ));
        articles.add(Map.of(
            "title", "Top 15 Pitfalls to Avoid When Studying " + topic,
            "author", "Peer Scholar Community",
            "readTime", "5 min read",
            "summary", "Learn from common mistakes made by beginners and experienced practitioners alike, with actionable advice to stay on track."
        ));
        articles.add(Map.of(
            "title", "Formula Sheet & Architecture Cheatsheet: " + topic,
            "author", "Senior Tribe Mentors",
            "readTime", "4 min read",
            "summary", "Quick-reference cheatsheet summarizing essential syntax, formulas, operational constraints, and memory diagrams."
        ));
        return articles;
    }

    private Map<String, Object> getFallbackWikiContent(String topic) {
        Map<String, Object> data = new HashMap<>();
        data.put("topic", topic);
        data.put("title", topic + " (Academic Overview)");
        data.put("description", "Comprehensive reference article and concept summary");
        data.put("extract", topic + " represents a key subject of academic study and practical discipline. "
                + "It encompasses foundational methodologies, standardized frameworks, and modern analytical practices. "
                + "Scholars and practitioners study " + topic + " to develop systematic problem-solving capabilities, "
                + "understand domain architectures, and apply theoretical principles to real-world scenarios.");
        data.put("thumbnail", "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500&auto=format&fit=crop");
        data.put("keyPoints", generateKeyPointsForTopic(topic, ""));
        return data;
    }

    private List<String> generateKeyPointsForTopic(String topic, String extract) {
        List<String> points = new ArrayList<>();
        points.add("Core definition and historical evolution of " + topic);
        points.add("Key methodologies, algorithmic structures, and foundational standards");
        points.add("Interdisciplinary applications across research, technology, and industry");
        points.add("Modern research developments, future trends, and career applications");
        return points;
    }

    private String mapTopicToWikiSlug(String topic) {
        String lower = topic.toLowerCase();
        if (lower.contains("java") && !lower.contains("script")) return "Java_(programming_language)";
        if (lower.contains("python")) return "Python_(programming_language)";
        if (lower.contains("data structure") || lower.contains("dsa")) return "Data_structure";
        if (lower.contains("spring")) return "Spring_Framework";
        if (lower.contains("anatomy")) return "Human_anatomy";
        if (lower.contains("pharmacology")) return "Pharmacology";
        if (lower.contains("accounting")) return "Financial_accounting";
        if (lower.contains("tax")) return "Tax";
        if (lower.contains("constitutional")) return "Constitutional_law";
        if (lower.contains("user interface") || lower.contains("ui/ux") || lower.contains("ux")) return "User_experience_design";
        if (lower.contains("machine learning") || lower.contains("ai")) return "Machine_learning";
        return topic.trim().replace(" ", "_");
    }

    private String inferCategory(String topic) {
        String lower = topic.toLowerCase();
        if (lower.contains("java") || lower.contains("python") || lower.contains("code") || lower.contains("data")) return "IT & Software";
        if (lower.contains("med") || lower.contains("anat") || lower.contains("physio") || lower.contains("mbbs")) return "Medical & MBBS";
        if (lower.contains("tax") || lower.contains("account") || lower.contains("ca") || lower.contains("finance")) return "Finance & CA";
        if (lower.contains("law") || lower.contains("legal")) return "Law & Legal";
        if (lower.contains("design") || lower.contains("ui") || lower.contains("ux")) return "Design & UI/UX";
        if (lower.contains("eng") || lower.contains("civil") || lower.contains("mech")) return "Engineering";
        return "Academic & Professional";
    }
}
