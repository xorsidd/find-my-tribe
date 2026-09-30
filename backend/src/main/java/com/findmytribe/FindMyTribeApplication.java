package com.findmytribe;

import com.findmytribe.models.Community;
import com.findmytribe.models.User;
import com.findmytribe.repositories.CommunityRepository;
import com.findmytribe.repositories.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.io.File;
import java.nio.file.Files;
import java.util.List;

@SpringBootApplication
public class FindMyTribeApplication {

    public static void main(String[] args) {
        loadDotEnv();
        SpringApplication.run(FindMyTribeApplication.class, args);
    }

    private static void loadDotEnv() {
        String[] possiblePaths = {
            ".env",
            "../.env",
            "../../.env",
            System.getProperty("user.dir") + File.separator + ".env",
            System.getProperty("user.dir") + File.separator + ".." + File.separator + ".env"
        };
        for (String path : possiblePaths) {
            File f = new File(path);
            if (f.exists() && f.isFile()) {
                try {
                    List<String> lines = Files.readAllLines(f.toPath());
                    for (String line : lines) {
                        line = line.trim();
                        if (line.isEmpty() || line.startsWith("#")) continue;
                        int eq = line.indexOf('=');
                        if (eq > 0) {
                            String key = line.substring(0, eq).trim();
                            String val = line.substring(eq + 1).trim();
                            if (val.startsWith("\"") && val.endsWith("\"") && val.length() >= 2) {
                                val = val.substring(1, val.length() - 1);
                            }
                            if (System.getProperty(key) == null && System.getenv(key) == null) {
                                System.setProperty(key, val);
                            }
                            if (key.equalsIgnoreCase("GEMINI_API_KEY")) {
                                System.setProperty("gemini.api.key", val);
                                System.setProperty("GEMINI_API_KEY", val);
                            }
                        }
                    }
                    System.out.println(">>> Loaded environment variables from: " + f.getCanonicalPath());
                    break;
                } catch (Exception e) {
                    System.err.println("Notice: Could not parse .env file: " + e.getMessage());
                }
            }
        }
    }

    @Bean
    public CommandLineRunner initDatabase(UserRepository userRepository, CommunityRepository communityRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            try {
                if (!userRepository.existsByUsernameIgnoreCase("admin")) {
                    User admin = new User();
                    admin.setUsername("admin");
                    admin.setEmail("admin@findmytribe.edu");
                    admin.setPassword(passwordEncoder.encode("admin123"));
                    admin.setRole("ADMIN");
                    admin.setDomainOfStudy("IT & Software");
                    admin.setBio("System Administrator for FindMyTribe MongoDB Infrastructure");
                    userRepository.save(admin);
                    System.out.println(">>> SEEDED ADMIN USER (admin / admin123) IN MONGODB DATABASE <<<");
                }

                // Seed standard Communities in MongoDB if empty so MongoDB Compass shows them
                if (communityRepository.count() == 0) {
                    List<Community> tribesToSeed = List.of(
                        createTribe("Java Developers", "IT & Software", "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop", "Core Java, Spring Boot 3, Microservices, and Cloud Architecture."),
                        createTribe("Doctors & MBBS Scholars", "Medical & MBBS", "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=500&auto=format&fit=crop", "Clinical medicine, pathology, pharmacology, and medical residency guidance."),
                        createTribe("Python & AI Enthusiasts", "IT & Software", "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop", "Machine learning, LLMs, neural networks, and Python problem solving."),
                        createTribe("BTech CSE & IT", "IT & Software", "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop", "Computer science fundamentals, operating systems, and placement prep."),
                        createTribe("Chartered Accountants (CA)", "Finance & CA", "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&auto=format&fit=crop", "Direct tax, GST compliance, financial auditing, and corporate finance."),
                        createTribe("Lawyers & Legal Studies (LLB/LLM)", "Law & Legal", "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500&auto=format&fit=crop", "Constitutional law, corporate law, litigation, and landmark judgments."),
                        createTribe("UI/UX & Product Design", "Design & UI/UX", "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&auto=format&fit=crop", "Design systems, Figma prototypes, user research, and interaction design."),
                        createTribe("Mechanical & Automobile Engineers", "Engineering", "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop", "Thermodynamics, robotics, CAD modeling, and industrial automation."),
                        createTribe("Civil Engineering & Architecture", "Engineering", "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500&auto=format&fit=crop", "Structural analysis, urban planning, BIM software, and construction management."),
                        createTribe("MBA & Business Administration", "Business & MBA", "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&auto=format&fit=crop", "Strategic marketing, startup growth, venture capital, and operations management.")
                    );
                    communityRepository.saveAll(tribesToSeed);
                    System.out.println(">>> SEEDED " + tribesToSeed.size() + " COMMUNITIES IN MONGODB DATABASE <<<");
                }
            } catch (Exception e) {
                System.err.println("Notice: MongoDB database initialization check skipped: " + e.getMessage());
            }
        };
    }

    private Community createTribe(String name, String category, String image, String desc) {
        Community c = new Community();
        c.setCommunityName(name);
        c.setCategory(category);
        c.setImage(image);
        c.setDescription(desc);
        return c;
    }
}
