# Find My Tribe 🌐

**Find My Tribe** is a modern full-stack web application that allows users to discover, join, and collaborate in academic and professional communities ("tribes") across 50+ different domains (such as Java Developers, BTech CSE, Medical Sciences, Chartered Accountancy, Law, and more).

---

## 🌟 Key Features

- **Domain-Specific Tribe Communities**: Discover and join 50+ curated tribes with domain filters, search, and member counts.
- **Tribe Feeds & Group Chats**: Post discussions, share study notes, upload images/embedded videos, and pin key messages to the live feed.
- **In-App Study Resource Hub & Native Media Player (Zero External Redirects)**:
  - 📺 **Native In-App Lecture Player**: Watch curated video lectures directly within the app. Uses clean, privacy-enhanced video embedding (`youtube-nocookie.com`) with branding shields that conceal external symbols and prevent navigation away from the site. Includes an interactive playlist to switch lectures on the fly.
  - 🌐 **In-App Wikipedia Academic Reader**: Read comprehensive academic overviews, thumbnails, extracts, and key conceptual takeaways fetched directly via Spring Boot REST API proxy (`/api/integrations/wiki`). Users stay inside the app without external redirects to Wikipedia.
  - 📰 **High-Yield Notes & Cheatsheets**: Study structured cheat sheets, exam revision points, and best practices with a one-click copy-to-clipboard feature.
  - 🤖 **AI Study Tutor Prompts**: Quick-start prompts to explain any concept, generate viva questions, or summarize formulas.
- **AI Academic Assistant (Google Gemini Powered)**:
  - Powered by Google Gemini REST API (`gemini-3.8-flash`).
  - Provides instant academic explanations, code debugging, formula breakdowns, and viva voce practice questions.
  - Live status indicator, interactive test connection tool, and graceful fallback to offline simulated guidance if no key is supplied.
- **Reputation & Gamification Engine**:
  - Earn dynamic reputation points: +10 pts per joined tribe, +15 pts per discussion post, +25 pts per study hour, +20 pts per pinned message, +5 pts bonus for an active 24-hour daily note.
- **24-Hour Daily Status Note Algorithm**:
  - Set a 100-character daily study goal that automatically expires after 24 hours (86,400,000 ms).
- **Stateless Authentication**:
  - Secure user registration and login using Spring Security 6, BCrypt password hashing, and JWT (JSON Web Tokens).
- **Multilingual Support (i18n)**:
  - Real-time internationalization supporting **English**, **Hindi (हिन्दी)**, and **Gujarati (ગુજરાતી)**.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (Glassmorphism Light & Dark Themes), JavaScript (ES6) |
| **Backend** | Java 17 / 21, Spring Boot 3.2.3 REST API |
| **Security** | Spring Security 6, JJWT (JSON Web Token), BCrypt Password Encoder |
| **Database** | MongoDB (localhost:27017/findmytribe) |
| **AI Integration** | Google Gemini REST API (`gemini-3.8-flash`) |
| **Build Tool** | Apache Maven 3.9+ |

---

## 🔑 How to Add Your Gemini REST API Key

You can configure your free Google Gemini API key in **any of the following 3 ways**:

### Option 1: Directly in the Web UI (Easiest)
1. Get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
2. Open the app and navigate to **Settings** (or open the **AI Assistant** page).
3. Paste your key into the **Google Gemini REST API Key** box and click **Save Key**.
4. Click **🧪 Test Key Connection** to instantly verify that your key is active!

### Option 2: In the `.env` File (Project Root)
1. Open or create `.env` in the root of the project:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   ```
2. The Spring Boot backend automatically reads `.env` on startup and binds it to `gemini.api.key`.

### Option 3: In `application.properties`
1. Open `backend/src/main/resources/application.properties`.
2. Set the property:
   ```properties
   gemini.api.key=your_actual_gemini_api_key_here
   ```

---

## 🚀 Running the Project

### Prerequisites
- **Java 17+** (JDK 17 or JDK 21)
- **Maven 3.9+** (or use the configured Maven distribution)
- **MongoDB** running locally on port 27017 (or via Docker)

### 1. Start MongoDB
Ensure MongoDB is running on `mongodb://localhost:27017`.

### 2. Start the Spring Boot Backend & Frontend
The Spring Boot backend serves both the REST API (`/api/**`) and the static frontend pages (`index.html`, `study.html`, `ai-chat.html`, etc.) on port 8080:

```bash
cd backend
mvn clean spring-boot:run
```

Once started:
- **Application URL**: `http://localhost:8080/`
- **Study Hub & Videos**: `http://localhost:8080/study.html`
- **AI Assistant**: `http://localhost:8080/ai-chat.html`
- **Settings**: `http://localhost:8080/settings.html`
- **Default Admin Account**: Username: `admin` | Password: `admin123`

---

## 📄 License

This project is licensed under the MIT License.
