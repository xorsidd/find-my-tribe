// ==========================================
// INTERNATIONALIZATION (i18n) ENGINE - COMPREHENSIVE
// Supports: English (en), Hindi (hi), Gujarati (gu)
// Full Text & Numeral Translation Across All Modules
// ==========================================

var translations = {
    en: {
        // App Identity
        "app.name": "FindMyTribe",
        "app.tagline": "Find your people. Excel together.",
        
        // Navigation
        "nav.home": "Dashboard",
        "nav.mytribes": "My Tribes",
        "nav.discover": "Discover Tribes",
        "nav.study": "Study Resource Hub",
        "nav.aichat": "AI Assistant",
        "nav.profile": "Profile",
        "nav.settings": "Settings",
        "nav.notifications": "Notifications",
        "nav.search": "Search",
        "nav.logout": "Logout",
        "nav.login": "Login",
        "nav.signup": "Sign Up",

        // Actions & Buttons
        "btn.join": "Join Tribe",
        "btn.leave": "Leave Tribe",
        "btn.chat": "Discussion Room",
        "btn.send": "Send Message",
        "btn.search": "Search",
        "btn.update": "Update Details",
        "btn.save": "Save Changes",
        "btn.getstarted": "Get Started Free",
        "btn.learnmore": "Open In-App",
        "btn.explore": "Explore Tribes",
        "btn.view": "View Resource",
        "btn.close": "Close",

        // Home & Dashboard
        "home.welcome": "Welcome back",
        "home.welcome_desc": "Stay updated with your communities, upcoming webinars, study materials, and AI tutoring assistant.",
        "home.stat_tribes": "Joined Tribes",
        "home.stat_hours": "Study Hours",
        "home.stat_posts": "Discussion Posts",
        "home.stat_points": "Reputation Points",
        "home.activity_title": "Joined Tribes Live Feed & Pinned Messages",
        "home.recommended_title": "Recommended Communities",
        "home.recommended_sub": "Popular student & professional tribes tailored for your goals.",
        "home.events_title": "Upcoming Webinars",
        "home.events_sub": "Join live study sessions with experts.",
        "home.quickai_title": "Ask AI Tutor Assistant",
        "home.quickai_sub": "Get immediate help on study questions.",
        "home.study_title": "Academic Resource Hub",
        "home.study_desc": "Watch video lectures, read Wikipedia summaries, and review cheat sheets in-app.",

        // Discover & My Tribes
        "discover.title": "Discover Communities (50+ Tribes)",
        "discover.subtitle": "Explore and join study groups, developer circles, and professional tribes across 50+ fields.",
        "mytribes.title": "My Joined Tribes",
        "mytribes.subtitle": "Your active communities and discussion channels.",
        "mytribes.empty": "You haven't joined any tribes yet. Go to Discover to find your tribe!",
        "search.placeholder": "Search 50+ tribes by name or category (e.g. BTech, MBBS, Java)...",

        // Study Resources Hub
        "study.title": "Academic Resource Hub 📚",
        "study.subtitle": "Watch lectures, read Wikipedia summaries, and study notes in-app with no external redirects.",
        "study.placeholder": "Search topic or concept (e.g. Java, Data Structures, Anatomy, Corporate Law, UI/UX)...",
        "study.cat_all": "All Domains",
        "study.cat_it": "IT & Software",
        "study.cat_med": "Medical & MBBS",
        "study.cat_eng": "Engineering",
        "study.cat_biz": "Business & MBA",
        "study.cat_fin": "Finance & CA",
        "study.cat_law": "Law & Legal",
        "study.cat_des": "Design & UI/UX",

        "study.tab_all": "🌟 All Materials",
        "study.tab_yt": "📺 Video Player & All Videos",
        "study.tab_wiki": "🌐 Wikipedia Academic Reader",
        "study.tab_notes": "📰 Notes & Cheatsheets",
        "study.tab_ai": "🤖 AI Study Tutor",
        "study.copy_summary": "📋 Copy Summary",
        "study.copy_note": "📋 Copy Revision Note",
        "study.watch_inapp": "▶️ Watch In-App",
        "study.elaborate": "🤖 Ask Gemini AI to Elaborate",
        "study.key_takeaways": "💡 Key Conceptual Takeaways",
        "study.high_yield": "📰 High-Yield Notes & Cheatsheets",
        "study.high_yield_sub": "Curated exam revision points, formula breakdowns, and best practices.",
        "study.reader_badge": "🌐 In-App Academic Reader (No External Redirect)",
        "study.player_badge": "📺 Native In-App Lecture Player",
        "study.player_clean": "🎓 FindMyTribe Native Player • Ad-Free Clean View",

        // AI Assistant
        "aichat.title": "AI Academic Assistant 🤖",
        "aichat.subtitle": "Get instant answers to study problems, code bugs, and career advice powered by Google Gemini.",
        "aichat.welcome": "👋 Hello! I am your Gemini AI Academic Assistant. Ask me anything about your studies, code debugging, exam preparations, or viva questions!",
        "aichat.placeholder": "Ask Gemini AI anything (e.g. Explain Binary Search, QuickSort, or Mitosis)...",
        "aichat.config_btn": "⚙️ Configure / Test API Key",
        "aichat.get_key": "🔑 Get Free Key ↗",

        // Profile Page
        "profile.title": "User Profile 👤",
        "profile.subtitle": "Manage your academic persona, real-time stats, and daily notes.",
        "profile.reputation": "Reputation Points",
        "profile.study_time": "Study Hours",
        "profile.posts": "Discussion Posts",
        "profile.tribes": "Joined Tribes",
        "profile.daily_note_title": "📝 24-Hour Daily Note",
        "profile.daily_note_desc": "Share your daily focus note, goal, or status. This note strictly resets in 24 hours and earns +5 reputation points!",
        "profile.write_note": "Write Daily Note",
        "profile.save_note": "💾 Update 24h Daily Note",
        "profile.edit_title": "✏️ Edit Personal Academic Details",
        "profile.save_changes": "Save Changes",
        "profile.role": "Account Role",
        "profile.add_post": "➕ Add New Post",
        "profile.rep_guide": "ℹ️ Reputation Guide",
        "profile.avatar_url": "Avatar Image URL",
        "profile.bio_label": "About Me / Academic Bio",
        "profile.bio_placeholder": "Tell your tribe about your goals...",
        "profile.max_chars": "Max 100 Chars",
        "profile.name_label": "Username / Display Name",

        // Settings Page
        "settings.title": "Account & System Settings ⚙️",
        "settings.subtitle": "Customize theme, language, security, and Gemini AI REST API key.",
        "settings.darkmode": "Dark Visual Mode",
        "settings.dark_mode": "Dark Visual Mode",
        "settings.dark_mode_desc": "Switch between light cyan and dark glassmorphic themes.",
        "settings.language": "App Interface Language",
        "settings.language_desc": "Supports English, Hindi, and Gujarati.",
        "settings.password_title": "Change Account Password",
        "settings.password_desc": "Update your encrypted MongoDB user password.",
        "settings.old_pass": "Current Password",
        "settings.new_pass": "New Password",
        "settings.update_pass_btn": "Update Password",
        "settings.apikey_title": "Google Gemini REST API Key",
        "settings.apikey_desc": "Used for live AI academic tutoring, code debugging, and study explanations.",
        "settings.apikey_placeholder": "Paste your Gemini REST API key (AIzaSy...)",
        "settings.get_key_link": "🔑 Get Free Key ↗",
        "settings.save_key_btn": "💾 Save Key",
        "settings.test_key_btn": "🧪 Test Key",
        "settings.key_saved": "🟢 Gemini REST API Key saved successfully! Testing connection now...",
        "settings.key_removed": "Gemini API Key removed. Spring Boot backend will use server/mock key.",

        // Notifications
        "notification.title": "Notifications & Alerts 🔔",
        "notification.subtitle": "Stay updated with community activity and discussion replies.",
        "notification.item1": "Welcome to FindMyTribe! Start by joining your first community.",
        "notification.item2": "Java Developers tribe posted new study notes.",
        "notification.item3": "AI Assistant feature is ready for your questions.",

        // Auth Pages
        "auth.login_title": "Welcome Back 👋",
        "auth.login_sub": "Sign in to access your tribes, study notes, and AI assistant.",
        "auth.signup_title": "Join FindMyTribe 🚀",
        "auth.signup_sub": "Connect with 15,000+ students and professionals across India.",
        "auth.domain": "Domain of Study",
        "auth.hero_title": "Your Academic Tribe Awaits",
        "auth.hero_desc": "Join 50+ specialized communities, collaborate on projects, get instant AI study help, and master your career goals.",
        "auth.hero_feat1": "Connect with top peers in BTech, MBBS, CA, Law & Design",
        "auth.hero_feat2": "Instant 24/7 AI Tutor powered by Google Gemini",
        "auth.hero_feat3": "Free revision notes, video lectures, and practice quizzes",
        "auth.username": "Username",
        "auth.email": "Email Address",
        "auth.password": "Password",
        "auth.confirm_password": "Confirm Password",
        "auth.has_account": "Already have an account?",
        "auth.no_account": "Don't have an account?",
        "auth.or": "OR CONTINUE WITH",

        // Units and Labels
        "unit.tribes": "Tribes",
        "unit.hours": "Hrs",
        "unit.posts": "Posts",
        "unit.points": "Pts",
        "unit.members": "members enrolled",

        // Community Tribes Names
        "dept.Java Developers": "Java Developers",
        "dept.Python & AI Enthusiasts": "Python & AI Enthusiasts",
        "dept.BTech CSE & IT": "BTech CSE & IT",
        "dept.Full Stack Web Developers": "Full Stack Web Developers",
        "dept.Data Science & Big Data": "Data Science & Big Data",
        "dept.Cybersecurity & Ethical Hacking": "Cybersecurity & Ethical Hacking",
        "dept.Cloud & DevOps (AWS/Azure)": "Cloud & DevOps (AWS/Azure)",
        "dept.Mobile App Dev (Flutter/React Native)": "Mobile App Dev (Flutter/React Native)",
        "dept.Blockchain & Web3": "Blockchain & Web3",
        "dept.Doctors & MBBS Scholars": "Doctors & MBBS Scholars",
        "dept.Dental Sciences (BDS/MDS)": "Dental Sciences (BDS/MDS)",
        "dept.Pharmacy & Pharmacology": "Pharmacy & Pharmacology",
        "dept.Nursing & Healthcare Leaders": "Nursing & Healthcare Leaders",
        "dept.Civil Engineering & Architecture": "Civil Engineering & Architecture",
        "dept.Mechanical & Automobile Engineers": "Mechanical & Automobile Engineers",
        "dept.Electrical & Electronics (EEE/ECE)": "Electrical & Electronics (EEE/ECE)",
        "dept.MBA & Business Administration": "MBA & Business Administration",
        "dept.Digital Marketing & Growth": "Digital Marketing & Growth",
        "dept.Chartered Accountants (CA)": "Chartered Accountants (CA)",
        "dept.Investment Banking & Equity": "Investment Banking & Equity",
        "dept.Lawyers & Legal Studies (LLB/LLM)": "Lawyers & Legal Studies (LLB/LLM)",
        "dept.UI/UX & Product Design": "UI/UX & Product Design",
        "dept.Graphic Designers & 3D Artists": "Graphic Designers & 3D Artists",

        // Tribe Chat Room & Sub-Parts
        "chat.room_title": "Discussion & Media Room",
        "chat.which_channel": "In this tribe, which channel are you going to chat in?",
        "chat.select_channel_desc": "Select a specialized sub-part channel for focused discussion:",
        "chat.all_channels": "🌟 All Channels",
        "chat.active_channel": "Active Channel",
        "chat.channel_label": "Channel",
        "chat.msg_placeholder": "Write a message to this channel...",
        "chat.send_btn": "Send Message",
        "chat.attach_image": "📷 Attach Image File",
        "chat.attach_video": "🎥 Attach Video File",
        "chat.pin_checkbox": "📌 Pin Message (+20 Rep Pts)",
        "chat.join_unlock": "Tribe Membership Required",
        "chat.join_unlock_desc": "You must join this tribe to unlock the discussion room, sub-part channels, share images/videos, and view pinned notes!",
        "chat.unlock_btn": "Join Tribe to Unlock Chat",
        "chat.active_members": "🟢 Active Tribe Members",
        "chat.back_btn": "← Back to My Tribes",
        "chat.joined_leave": "✓ Joined Tribe (Leave)",
        "chat.join_tribe": "➕ Join Tribe",
        "chat.available_channels": "Available discussion channels in this tribe:",

        // Footer
        "footer.rights": "© 2026 FindMyTribe. Built with passion for students & professionals."
    },

    hi: {
        // App Identity
        "app.name": "FindMyTribe",
        "app.tagline": "अपने लोगों को खोजें। साथ मिलकर सफलता पाएं।",
        
        // Navigation
        "nav.home": "डैशबोर्ड",
        "nav.mytribes": "मेरे समुदाय",
        "nav.discover": "समुदाय खोजें",
        "nav.study": "अध्ययन संसाधन केंद्र",
        "nav.aichat": "एआई सहायक",
        "nav.profile": "प्रोफ़ाइल",
        "nav.settings": "सेटिंग्स",
        "nav.notifications": "अधिसूचनाएं",
        "nav.search": "खोजें",
        "nav.logout": "लॉगआउट",
        "nav.login": "लॉग इन",
        "nav.signup": "साइन अप",

        // Actions & Buttons
        "btn.join": "समुदाय में जुड़ें",
        "btn.leave": "समुदाय छोड़ें",
        "btn.chat": "चर्चा कक्ष",
        "btn.send": "संदेश भेजें",
        "btn.search": "खोजें",
        "btn.update": "अपडेट करें",
        "btn.save": "परिवर्तन सहेजें",
        "btn.getstarted": "मुफ़्त शुरू करें",
        "btn.learnmore": "ऐप में खोलें",
        "btn.explore": "समुदाय खोजें",
        "btn.view": "संसाधन देखें",
        "btn.close": "बंद करें",

        // Home & Dashboard
        "home.welcome": "वापसी पर स्वागत है",
        "home.welcome_desc": "अपने समुदायों, आगामी वेबिनार, अध्ययन सामग्री और एआई ट्यूटर के साथ अपडेट रहें।",
        "home.stat_tribes": "जुड़े हुए समुदाय",
        "home.stat_hours": "अध्ययन घंटे",
        "home.stat_posts": "चर्चा संदेश",
        "home.stat_points": "प्रतिष्ठा अंक",
        "home.activity_title": "जुड़े हुए समुदायों की लाइव फ़ीड और पिन संदेश",
        "home.recommended_title": "अनुशंसित समुदाय",
        "home.recommended_sub": "आपके लक्ष्यों के अनुरूप लोकप्रिय छात्र व व्यावसायिक समुदाय।",
        "home.events_title": "आगामी वेबिनार",
        "home.events_sub": "विशेषज्ञों के साथ लाइव अध्ययन सत्रों में भाग लें।",
        "home.quickai_title": "एआई ट्यूटर से पूछें",
        "home.quickai_sub": "अध्ययन से जुड़े प्रश्नों पर तुरंत सहायता प्राप्त करें।",
        "home.study_title": "शैक्षणिक अध्ययन संसाधन केंद्र",
        "home.study_desc": "वीडियो व्याख्यान देखें, विकिपीडिया सारांश पढ़ें और नोट्स प्राप्त करें।",

        // Discover & My Tribes
        "discover.title": "समुदायों की खोज करें (५०+ समुदाय)",
        "discover.subtitle": "५०+ क्षेत्रों में स्टडी ग्रुप्स, डेवलपर सर्कल्स और ट्राइब्स से जुड़ें।",
        "mytribes.title": "मेरे जुड़े हुए समुदाय",
        "mytribes.subtitle": "आपके सक्रिय समुदाय और चर्चा चैनल।",
        "mytribes.empty": "आप अभी तक किसी समुदाय में नहीं जुड़े हैं। 'समुदाय खोजें' पर जाएँ!",
        "search.placeholder": "५०+ समुदायों को नाम या श्रेणी से खोजें (उदा. बीटेक, एमबीबीएस, जावा)...",

        // Study Resources Hub
        "study.title": "शैक्षणिक अध्ययन संसाधन केंद्र 📚",
        "study.subtitle": "इन-ऐप व्याख्यान देखें, विकिपीडिया सारांश पढ़ें और नोट्स प्राप्त करें।",
        "study.placeholder": "विषय या अवधारणा खोजें (उदा. जावा, डेटा स्ट्रक्चर, बायोकेमिस्ट्री, टैक्स लॉ)...",
        "study.cat_all": "सभी क्षेत्र",
        "study.cat_it": "आईटी और सॉफ्टवेयर",
        "study.cat_med": "मेडिकल और MBBS",
        "study.cat_eng": "इंजीनियरिंग",
        "study.cat_biz": "बिजनेस और MBA",
        "study.cat_fin": "वित्त और CA",
        "study.cat_law": "कानून और लीगल",
        "study.cat_des": "डिजाइन और UI/UX",

        "study.tab_all": "🌟 सभी सामग्री",
        "study.tab_yt": "📺 इन-ऐप वीडियो प्लेयर",
        "study.tab_wiki": "🌐 विकिपीडिया अकादमिक पाठक",
        "study.tab_notes": "📰 नोट्स और चीटशीट",
        "study.tab_ai": "🤖 एआई स्टडी ट्यूटर",
        "study.copy_summary": "📋 सारांश कॉपी करें",
        "study.copy_note": "📋 नोट कॉपी करें",
        "study.watch_inapp": "▶️ इन-ऐप देखें",
        "study.elaborate": "🤖 जेमिनी एआई से विस्तृत विवरण पूछें",
        "study.key_takeaways": "💡 मुख्य वैचारिक बिंदु",
        "study.high_yield": "📰 महत्वपूर्ण परीक्षा नोट्स और चीटशीट",
        "study.high_yield_sub": "त्वरित परीक्षा पुनरावलोकन बिंदु, सूत्र और सर्वोत्तम अभ्यास।",
        "study.reader_badge": "🌐 इन-ऐप अकादमिक पाठक (कोई बाहरी रीडायरेक्ट नहीं)",
        "study.player_badge": "📺 इन-ऐप व्याख्यान प्लेयर",
        "study.player_clean": "🎓 FindMyTribe प्लेयर • स्वच्छ विज्ञापन-मुक्त दृश्य",

        // AI Assistant
        "aichat.title": "एआई शैक्षणिक सहायक 🤖",
        "aichat.subtitle": "गूगल जेमिनी द्वारा संचालित अध्ययन और करियर संबंधी सवालों के तुरंत उत्तर पाएं।",
        "aichat.welcome": "👋 नमस्ते! मैं आपका जेमिनी एआई अध्ययन सहायक हूँ। अपनी पढ़ाई, कोडिंग या परीक्षा से जुड़ा कोई भी सवाल पूछें!",
        "aichat.placeholder": "जेमिनी एआई से कुछ भी पूछें (उदा. बाइनरी सर्च, क्विक सॉर्ट समझाएं)...",
        "aichat.config_btn": "⚙️ एपीआई कुंजी सेट / टेस्ट करें",
        "aichat.get_key": "🔑 मुफ़्त कुंजी प्राप्त करें ↗",

        // Profile Page
        "profile.title": "छात्र प्रोफ़ाइल 👤",
        "profile.subtitle": "आपकी शैक्षणिक उपलब्धियां, २४ घंटे का दैनिक नोट और समुदाय प्रतिष्ठा।",
        "profile.reputation": "प्रतिष्ठा अंक",
        "profile.study_time": "अध्ययन घंटे",
        "profile.posts": "चर्चा संदेश",
        "profile.tribes": "जुड़े हुए समुदाय",
        "profile.daily_note_title": "📝 २४-घंटे का दैनिक नोट",
        "profile.daily_note_desc": "अपना दैनिक अध्ययन लक्ष्य या स्थिति साझा करें। यह नोट २४ घंटों में रीसेट होता है और +५ प्रतिष्ठा अंक देता है!",
        "profile.write_note": "दैनिक नोट लिखें",
        "profile.save_note": "💾 २४ घंटे का दैनिक नोट सहेजें",
        "profile.edit_title": "✏️ व्यक्तिगत शैक्षणिक विवरण संपादित करें",
        "profile.save_changes": "परिवर्तन सहेजें",
        "profile.role": "खाता प्रकार",
        "profile.add_post": "➕ नया पोस्ट जोड़ें",
        "profile.rep_guide": "ℹ️ प्रतिष्ठा मार्गदर्शिका",
        "profile.avatar_url": "अवतार छवि URL",
        "profile.bio_label": "बायो / शैक्षणिक परिचय",
        "profile.bio_placeholder": "अपने समुदाय को अपने लक्ष्यों के बारे में बताएं...",
        "profile.max_chars": "अधिकतम १०० अक्षर",
        "profile.name_label": "उपयोगकर्ता नाम / प्रदर्शित नाम",

        // Settings Page
        "settings.title": "खाता और सिस्टम सेटिंग्स ⚙️",
        "settings.subtitle": "थीम, भाषा, सुरक्षा और जेमिनी एआई कुंजी अनुकूलित करें।",
        "settings.darkmode": "डार्क मोड",
        "settings.dark_mode": "डार्क मोड",
        "settings.dark_mode_desc": "लाइट सियान और डार्क ग्लास थीम के बीच स्विच करें।",
        "settings.language": "ऐप इंटरफ़ेस भाषा",
        "settings.language_desc": "अंग्रेजी, हिंदी और गुजराती का समर्थन करता है।",
        "settings.password_title": "खाता पासवर्ड बदलें",
        "settings.password_desc": "अपना एन्क्रिप्टेड मोंगोडीबी पासवर्ड अपडेट करें।",
        "settings.old_pass": "वर्तमान पासवर्ड",
        "settings.new_pass": "नया पासवर्ड",
        "settings.update_pass_btn": "पासवर्ड अपडेट करें",
        "settings.apikey_title": "गूगल जेमिनी रेस्ट एपीआई कुंजी",
        "settings.apikey_desc": "लाइव एआई शैक्षणिक ट्यूटर और कोड डिबगिंग के लिए उपयोग किया जाता है।",
        "settings.apikey_placeholder": "अपनी जेमिनी रेस्ट एपीआई कुंजी दर्ज करें (AIzaSy...)",
        "settings.get_key_link": "🔑 मुफ़्त कुंजी प्राप्त करें ↗",
        "settings.save_key_btn": "💾 कुंजी सहेजें",
        "settings.test_key_btn": "🧪 कनेक्शन परीक्षण",
        "settings.key_saved": "🟢 जेमिनी एपीआई कुंजी सफलतापूर्वक सहेजी गई!",
        "settings.key_removed": "कुंजी हटा दी गई। सर्वर डिफ़ॉल्ट का उपयोग होगा।",

        // Notifications
        "notification.title": "सूचनाएं और अलर्ट 🔔",
        "notification.subtitle": "सामुदायिक गतिविधियों और चर्चाओं से अपडेट रहें।",
        "notification.item1": "FindMyTribe में आपका स्वागत है! अपने पहले समुदाय में जुड़ें।",
        "notification.item2": "जावा डेवलपर्स समुदाय ने नए अध्ययन नोट्स साझा किए।",
        "notification.item3": "एआई सहायक आपके प्रश्नों के लिए तैयार है।",

        // Auth Pages
        "auth.login_title": "वापसी पर स्वागत है 👋",
        "auth.login_sub": "अपने समुदायों, लिंक और एआई सहायक तक पहुँचने के लिए साइन इन करें।",
        "auth.signup_title": "FindMyTribe से जुड़ें 🚀",
        "auth.signup_sub": "भारत भर के १५,०००+ छात्रों और पेशेवरों के साथ जुड़ें।",
        "auth.domain": "अध्ययन का क्षेत्र",
        "auth.hero_title": "आपका शैक्षणिक समुदाय आपका इंतजार कर रहा है",
        "auth.hero_desc": "५०+ समुदायों में शामिल हों, परियोजनाओं पर सहयोग करें और एआई अध्ययन सहायता प्राप्त करें।",
        "auth.hero_feat1": "बीटेक, एमबीबीएस, सीए और कानून के बेहतरीन साथियों से जुड़ें",
        "auth.hero_feat2": "गूगल जेमिनी द्वारा संचालित २४/७ एआई ट्यूटर",
        "auth.hero_feat3": "मुफ़्त नोट्स, वीडियो व्याख्यान और प्रश्नोत्तरी",
        "auth.username": "उपयोगकर्ता नाम",
        "auth.email": "ईमेल पता",
        "auth.password": "पासवर्ड",
        "auth.confirm_password": "पासवर्ड की पुष्टि करें",
        "auth.has_account": "पहले से खाता है?",
        "auth.no_account": "खाता नहीं है?",
        "auth.or": "या इसके साथ जारी रखें",

        // Units and Labels
        "unit.tribes": "समुदाय",
        "unit.hours": "घंटे",
        "unit.posts": "संदेश",
        "unit.points": "अंक",
        "unit.members": "सदस्य नामांकित",

        // Community Tribes Names (Hindi)
        "dept.Java Developers": "जावा डेवलपर्स",
        "dept.Python & AI Enthusiasts": "पायथन और एआई उत्साही",
        "dept.BTech CSE & IT": "बीटेक सीएसई और आईटी",
        "dept.Full Stack Web Developers": "फुल स्टैक वेब डेवलपर्स",
        "dept.Data Science & Big Data": "डेटा साइंस और बिग डेटा",
        "dept.Cybersecurity & Ethical Hacking": "साइबर सुरक्षा और एथिकल हैकिंग",
        "dept.Cloud & DevOps (AWS/Azure)": "क्लाउड और डेवऑप्स (एडब्ल्यूएस/एज़्योर)",
        "dept.Mobile App Dev (Flutter/React Native)": "मोबाइल ऐप विकास (फ्लटर/रिएक्ट नेटिव)",
        "dept.Blockchain & Web3": "ब्लॉकचेन और वेब३",
        "dept.Doctors & MBBS Scholars": "डॉक्टर्स और एमबीबीएस विद्वान",
        "dept.Dental Sciences (BDS/MDS)": "दंत चिकित्सा विज्ञान (बीडीएस/एमडीएस)",
        "dept.Pharmacy & Pharmacology": "फार्मेसी और फार्माकोलॉजी",
        "dept.Nursing & Healthcare Leaders": "नर्सिंग और स्वास्थ्य सेवा लीडर्स",
        "dept.Civil Engineering & Architecture": "सिविल इंजीनियरिंग और वास्तुकला",
        "dept.Mechanical & Automobile Engineers": "मैकेनिकल और ऑटोमोबाइल इंजीनियर्स",
        "dept.Electrical & Electronics (EEE/ECE)": "इलेक्ट्रिकल और इलेक्ट्रॉनिक्स (ईईई/ईसीई)",
        "dept.MBA & Business Administration": "एमबीए और बिजनेस एडमिनिस्ट्रेशन",
        "dept.Digital Marketing & Growth": "डिजिटल मार्केटिंग और ग्रोथ",
        "dept.Chartered Accountants (CA)": "चार्टर्ड एकाउंटेंट्स (सीए)",
        "dept.Investment Banking & Equity": "इन्वेस्टमेंट बैंकिंग और इक्विटी",
        "dept.Lawyers & Legal Studies (LLB/LLM)": "वकील और विधि अध्ययन (एलएलबी/एलएलएम)",
        "dept.UI/UX & Product Design": "यूआई/यूएक्स और उत्पाद डिज़ाइन",
        "dept.Graphic Designers & 3D Artists": "ग्राफिक डिजाइनर्स और ३डी कलाकार",

        // Tribe Chat Room & Sub-Parts (Hindi)
        "chat.room_title": "चर्चा और मीडिया कक्ष",
        "chat.which_channel": "इस समुदाय में आप किस उप-भाग में चर्चा करने जा रहे हैं?",
        "chat.select_channel_desc": "लक्षित और केंद्रित चर्चा के लिए विशिष्ट उप-भाग चैनल चुनें:",
        "chat.all_channels": "🌟 सभी उप-भाग",
        "chat.active_channel": "सक्रिय चैनल",
        "chat.channel_label": "चैनल",
        "chat.msg_placeholder": "इस चैनल में संदेश लिखें...",
        "chat.send_btn": "संदेश भेजें",
        "chat.attach_image": "📷 छवि फ़ाइल संलग्न करें",
        "chat.attach_video": "🎥 वीडियो फ़ाइल संलग्न करें",
        "chat.pin_checkbox": "📌 संदेश पिन करें (+२० प्रतिष्ठा अंक)",
        "chat.join_unlock": "समुदाय सदस्यता आवश्यक है",
        "chat.join_unlock_desc": "चर्चा कक्ष, उप-भागों में बातचीत, मीडिया साझा करने और पिन संदेश देखने के लिए इस समुदाय में शामिल होना आवश्यक है!",
        "chat.unlock_btn": "चैट अनलॉक करने के लिए समुदाय में जुड़ें",
        "chat.active_members": "🟢 सक्रिय समुदाय सदस्य",
        "chat.back_btn": "← मेरे समुदाय पर वापस",
        "chat.joined_leave": "✓ जुड़े हुए हैं (छोड़ें)",
        "chat.join_tribe": "➕ समुदाय में जुड़ें",
        "chat.available_channels": "इस समुदाय में उपलब्ध चर्चा चैनल / उप-भाग:",

        // Footer
        "footer.rights": "© २०२६ FindMyTribe. छात्रों और पेशेवरों के लिए निर्मित।"
    },

    gu: {
        // App Identity
        "app.name": "FindMyTribe",
        "app.tagline": "તમારા લોકોને શોધો. સાથે મળીને સફળ થાઓ.",
        
        // Navigation
        "nav.home": "ડેશબોર્ડ",
        "nav.mytribes": "મારા સમુદાયો",
        "nav.discover": "સમુદાયો શોધો",
        "nav.study": "અભ્યાસ સંસાધન કેન્દ્ર",
        "nav.aichat": "AI સહાયક",
        "nav.profile": "પ્રોફાઇલ",
        "nav.settings": "સેટિંગ્સ",
        "nav.notifications": "સૂચનાઓ",
        "nav.search": "શોધો",
        "nav.logout": "લૉગ આઉટ",
        "nav.login": "લૉગ ઇન",
        "nav.signup": "સાઇન અપ",

        // Actions & Buttons
        "btn.join": "જોડાઓ",
        "btn.leave": "છોડો",
        "btn.chat": "ચર્ચા રૂમ",
        "btn.send": "સંદેશ મોકલો",
        "btn.search": "શોધો",
        "btn.update": "અપડેટ કરો",
        "btn.save": "સાચવો",
        "btn.getstarted": "મફત શરૂ કરો",
        "btn.learnmore": "એપમાં ખોલો",
        "btn.explore": "શોધો",
        "btn.view": "જુઓ",
        "btn.close": "બંધ કરો",

        // Home & Dashboard
        "home.welcome": "સ્વાગત છે",
        "home.welcome_desc": "તમારા સમુદાયો, આગામી વેબિનાર, અભ્યાસ સામગ્રી અને AI ટ્યુટર સાથે અદ્યતન રહો.",
        "home.stat_tribes": "જોડાયેલા સમુદાયો",
        "home.stat_hours": "અભ્યાસ કલાકો",
        "home.stat_posts": "ચર્ચા સંદેશાઓ",
        "home.stat_points": "પ્રતિષ્ઠા પોઇન્ટ્સ",
        "home.activity_title": "સમુદાયોની લાઈવ ફીડ અને પિન કરેલા સંદેશાઓ",
        "home.recommended_title": "ભલામણ કરેલ સમુદાયો",
        "home.recommended_sub": "તમારા લક્ષ્યો પર આધારિત પસંદ કરેલા લોકપ્રિય સમુદાયો.",
        "home.events_title": "આગામી વેબિનારો",
        "home.events_sub": "નિષ્ણાતો સાથે લાઇવ અભ્યાસ સત્રોમાં જોડાઓ.",
        "home.quickai_title": "AI ટ્યુટરને પૂછો",
        "home.quickai_sub": "અભ્યાસ પ્રશ્નો પર ત્વરિત સહાય મેળવો.",
        "home.study_title": "શૈક્ષણિક સંસાધન કેન્દ્ર",
        "home.study_desc": "વિડિઓ વ્યાખ્યાનો જુઓ, વિકિપીડિયા સારાંશ વાંચો અને નોંધો મેળવો.",

        // Discover & My Tribes
        "discover.title": "સમુદાયોની શોધ કરો (૫૦+ સમુદાયો)",
        "discover.subtitle": "૫૦+ ક્ષેત્રોમાં સ્ટડી ગ્રુપ્સ, ડેવલપર વર્તુળો અને ટ્રાઇબ્સ સાથે જોડાઓ.",
        "mytribes.title": "મારા જોડાયેલા સમુદાયો",
        "mytribes.subtitle": "તમારા સક્રિય સમુદાયો અને ચર્ચા ચેનલો.",
        "mytribes.empty": "તમે હજી સુધી કોઈ સમુદાયમાં જોડાયા નથી. 'સમુદાયો શોધો' પર જાઓ!",
        "search.placeholder": "૫૦+ સમુદાયોને નામ દ્વારા શોધો (દા.ત. BTech, MBBS, Java)...",

        // Study Resources Hub
        "study.title": "શૈક્ષણિક સંસાધન કેન્દ્ર 📚",
        "study.subtitle": "ઇન-એપ વ્યાખ્યાનો જુઓ, વિકિપીડિયા સારાંશ વાંચો અને અભ્યાસ નોંધ મેળવો.",
        "study.placeholder": "વિષય અથવા ખ્યાલ શોધો (દા.ત. Java, Data Structures, Biochemistry)...",
        "study.cat_all": "તમામ ક્ષેત્રો",
        "study.cat_it": "IT અને સોફ્ટવેર",
        "study.cat_med": "મેડિકલ અને MBBS",
        "study.cat_eng": "એન્જિનિયરિંગ",
        "study.cat_biz": "બિઝનેસ અને MBA",
        "study.cat_fin": "ફાઇનાન્સ અને CA",
        "study.cat_law": "કાયદો અને લીગલ",
        "study.cat_des": "ડિઝાઇન અને UI/UX",

        "study.tab_all": "🌟 તમામ સામગ્રી",
        "study.tab_yt": "📺 વિડીયો પ્લેયર અને તમામ વિડીયો",
        "study.tab_wiki": "🌐 વિકિપીડિયા એકેડેમિક રીડર",
        "study.tab_notes": "📰 નોંધો અને ચીટશીટ",
        "study.tab_ai": "🤖 AI અભ્યાસ ટ્યુટર",
        "study.copy_summary": "📋 સારાંશ કૉપિ કરો",
        "study.copy_note": "📋 નોંધ કૉપિ કરો",
        "study.watch_inapp": "▶️ ઇન-એપ જુઓ",
        "study.elaborate": "🤖 Gemini AI પાસેથી વિગતવાર સમજૂતી મેળવો",
        "study.key_takeaways": "💡 મુખ્ય વૈચારિક મુદ્દાઓ",
        "study.high_yield": "📰 મહત્વપૂર્ણ અભ્યાસ નોંધો અને ચીટશીટ",
        "study.high_yield_sub": "પરીક્ષા પુનરાવર્તન મુદ્દાઓ, સૂત્રો અને શ્રેષ્ઠ પદ્ધતિઓ.",
        "study.reader_badge": "🌐 ઇન-એપ એકેડેમિક રીડર (કોઈ બાહ્ય રીડાયરેક્ટ નહીં)",
        "study.player_badge": "📺 ઇન-એપ વ્યાખ્યાન પ્લેયર",
        "study.player_clean": "🎓 FindMyTribe પ્લેયર • સ્વચ્છ જાહેરાત-મુક્ત વ્યુ",

        // AI Assistant
        "aichat.title": "AI શૈક્ષણિક સહાયક 🤖",
        "aichat.subtitle": "Google Gemini દ્વારા સંચાલિત પ્રશ્નોના ત્વરિત જવાબો મેળવો.",
        "aichat.welcome": "👋 નમસ્તે! હું તમારો Gemini AI અભ્યાસ સહાયક છું. અભ્યાસ અથવા પરીક્ષા સંબંધિત કોઈપણ પ્રશ્ન પૂછો!",
        "aichat.placeholder": "Gemini AI ને કંઈપણ પૂછો (દા.ત. બાઈનરી સર્ચ, ક્વિક સોર્ટ સમજાવો)...",
        "aichat.config_btn": "⚙️ API કી ગોઠવો / ટેસ્ટ કરો",
        "aichat.get_key": "🔑 મફત કી મેળવો ↗",

        // Profile Page
        "profile.title": "વિદ્યાર્થી પ્રોફાઇલ 👤",
        "profile.subtitle": "તમારી શૈક્ષણિક સિદ્ધિઓ, ૨૪-કલાકની દૈનિક નોંધ અને પ્રતિષ્ઠા.",
        "profile.reputation": "પ્રતિષ્ઠા પોઇન્ટ્સ",
        "profile.study_time": "અભ્યાસ કલાકો",
        "profile.posts": "ચર્ચા સંદેશાઓ",
        "profile.tribes": "જોડાયેલા સમુદાયો",
        "profile.daily_note_title": "📝 ૨૪-કલાક દૈનિક સ્થિતિ નોંધ",
        "profile.daily_note_desc": "તમારો દૈનિક અભ્યાસ લક્ષ્ય અથવા સ્થિતિ શેર કરો. આ નોંધ ૨૪ કલાકમાં રીસેટ થાય છે અને +૫ પ્રતિષ્ઠા પોઇન્ટ આપે છે!",
        "profile.write_note": "દૈનિક નોંધ લખો",
        "profile.save_note": "💾 ૨૪ કલાકની દૈનિક નોંધ સાચવો",
        "profile.edit_title": "✏️ વ્યક્તિગત શૈક્ષણિક વિગતો સંપાદિત કરો",
        "profile.save_changes": "ફેરફારો સાચવો",
        "profile.role": "ખાતાનો પ્રકાર",
        "profile.add_post": "➕ નવી પોસ્ટ ઉમેરો",
        "profile.rep_guide": "ℹ️ પ્રતિષ્ઠા માર્ગદર્શિકા",
        "profile.avatar_url": "અવતાર છબી URL",
        "profile.bio_label": "બાયો / શૈક્ષણિક પરિચય",
        "profile.bio_placeholder": "તમારા સમુદાયને તમારા લક્ષ્યો વિશે જણાવો...",
        "profile.max_chars": "મહત્તમ ૧૦૦ અક્ષરો",
        "profile.name_label": "વપરાશકર્તા નામ / પ્રદર્શિત નામ",

        // Settings Page
        "settings.title": "ખાતા અને સિસ્ટમ સેટિંગ્સ ⚙️",
        "settings.subtitle": "થીમ, ભાષા, સુરક્ષા અને Gemini AI કી કસ્ટમાઇઝ કરો.",
        "settings.darkmode": "ડાર્ક મોડ",
        "settings.dark_mode": "ડાર્ક મોડ",
        "settings.dark_mode_desc": "લાઇટ સ્યાન અને ડાર્ક થીમ્સ વચ્ચે સ્વિચ કરો.",
        "settings.language": "એપ ઈન્ટરફેસ ભાષા",
        "settings.language_desc": "અંગ્રેજી, હિન્દી અને ગુજરાતીને સપોર્ટ કરે છે.",
        "settings.password_title": "ખાતાનો પાસવર્ડ બદલો",
        "settings.password_desc": "તમારો એનક્રિપ્ટેડ MongoDB વપરાશકર્તા પાસવર્ડ અપડેટ કરો.",
        "settings.old_pass": "હાલનો પાસવર્ડ",
        "settings.new_pass": "નવો પાસવર્ડ",
        "settings.update_pass_btn": "પાસવર્ડ અપડેટ કરો",
        "settings.apikey_title": "Google Gemini REST API કી",
        "settings.apikey_desc": "લાઈવ AI શૈક્ષણિક ટ્યુટરિંગ અને કોડ ડિબગિંગ માટે વપરાય છે.",
        "settings.apikey_placeholder": "તમારી Gemini API કી પેસ્ટ કરો (AIzaSy...)",
        "settings.get_key_link": "🔑 મફત કી મેળવો ↗",
        "settings.save_key_btn": "💾 કી સાચવો",
        "settings.test_key_btn": "🧪 કનેક્શન ટેસ્ટ કરો",
        "settings.key_saved": "🟢 Gemini REST API કી સફળતાપૂર્વક સાચવવામાં આવી!",
        "settings.key_removed": "કી દૂર કરવામાં આવી છે.",

        // Notifications
        "notification.title": "સૂચનાઓ અને ચેતવણીઓ 🔔",
        "notification.subtitle": "સમુદાય પ્રવૃત્તિ અને ચર્ચાઓ સાથે અપડેટ રહો.",
        "notification.item1": "FindMyTribe માં સ્વાગત છે! તમારા પ્રથમ સમુદાયમાં જોડાઓ.",
        "notification.item2": "જાવા ડેવલપર્સ સમુદાયે નવી અભ્યાસ નોંધો શેર કરી.",
        "notification.item3": "AI સહાયક તમારા પ્રશ્નો માટે તૈયાર છે.",

        // Auth Pages
        "auth.login_title": "પાછા આવવા બદલ સ્વાગત છે 👋",
        "auth.login_sub": "તમારા સમુદાયો અને AI સહાયક મેળવવા માટે લૉગ ઇન કરો.",
        "auth.signup_title": "FindMyTribe માં જોડાઓ 🚀",
        "auth.signup_sub": "ગુજરાત અને ભારતભરના ૧૫,૦૦૦+ વિદ્યાર્થીઓ સાથે જોડાઓ.",
        "auth.domain": "અભ્યાસનું ક્ષેત્ર",
        "auth.hero_title": "તમારો શૈક્ષણિક સમુદાય તમારી રાહ જોઈ રહ્યો છે",
        "auth.hero_desc": "૫૦+ સમુદાયોમાં જોડાઓ, પ્રોજેક્ટ્સ પર કામ કરો અને AI અભ્યાસ મદદ મેળવો.",
        "auth.hero_feat1": "BTech, MBBS અને CA ના શ્રેષ્ઠ વિદ્યાર્થીઓ સાથે જોડાઓ",
        "auth.hero_feat2": "Google Gemini દ્વારા સંચાલિત ૨૪/૭ AI ટ્યુટર",
        "auth.hero_feat3": "મફત પુનરાવર્તન નોંધો, વિડિઓ લેક્ચર્સ અને ક્વિઝ",
        "auth.username": "વપરાશકર્તા નામ",
        "auth.email": "ઇમેઇલ સરનામું",
        "auth.password": "પાસવર્ડ",
        "auth.confirm_password": "પાસવર્ડની પુષ્ટિ કરો",
        "auth.has_account": "પહેલેથી એકાઉન્ટ છે?",
        "auth.no_account": "એકાઉન્ટ નથી?",
        "auth.or": "અથવા આની સાથે ચાલુ રાખો",

        // Units and Labels
        "unit.tribes": "સમુદાયો",
        "unit.hours": "કલાકો",
        "unit.posts": "સંદેશાઓ",
        "unit.points": "પોઈન્ટ્સ",
        "unit.members": "સભ્યો નોંધાયેલા",

        // Community Tribes Names (Gujarati)
        "dept.Java Developers": "જાવા ડેવલપર્સ",
        "dept.Python & AI Enthusiasts": "પાયથોન અને AI ઉત્સાહીઓ",
        "dept.BTech CSE & IT": "બીટેક સીએસઈ અને આઈટી",
        "dept.Full Stack Web Developers": "ફુલ સ્ટેક વેબ ડેવલપર્સ",
        "dept.Data Science & Big Data": "ડેટા સાયન્સ અને બિગ ડેટા",
        "dept.Cybersecurity & Ethical Hacking": "સાયબર સુરક્ષા અને એથિકલ હેકિંગ",
        "dept.Cloud & DevOps (AWS/Azure)": "ક્લાઉડ અને ડેવઓપ્સ (AWS/Azure)",
        "dept.Mobile App Dev (Flutter/React Native)": "મોબાઇલ એપ ડેવલપમેન્ટ (ફ્લટર/રિએક્ટ નેટિવ)",
        "dept.Blockchain & Web3": "બ્લોકચેન અને વેબ૩",
        "dept.Doctors & MBBS Scholars": "ડોક્ટર્સ અને MBBS વિદ્વાનો",
        "dept.Dental Sciences (BDS/MDS)": "દંત વિજ્ઞાન (BDS/MDS)",
        "dept.Pharmacy & Pharmacology": "ફાર્મસી અને ફાર્માકોલોજી",
        "dept.Nursing & Healthcare Leaders": "નર્સિંગ અને હેલ્થકેર લીડર્સ",
        "dept.Civil Engineering & Architecture": "સિવિલ એન્જિનિયરિંગ અને આર્કિટેક્ચર",
        "dept.Mechanical & Automobile Engineers": "મિકેનિકલ અને ઓટોમોબાઈલ એન્જિનિયર્સ",
        "dept.Electrical & Electronics (EEE/ECE)": "ઇલેક્ટ્રિકલ અને ઇલેક્ટ્રોનિક્સ (EEE/ECE)",
        "dept.MBA & Business Administration": "MBA અને બિઝનેસ એડમિનિસ્ટ્રેશન",
        "dept.Digital Marketing & Growth": "ડિજિટલ માર્કેટિંગ અને ગ્રોથ",
        "dept.Chartered Accountants (CA)": "ચાર્ટર્ડ એકાઉન્ટન્ટ્સ (CA)",
        "dept.Investment Banking & Equity": "ઇન્વેસ્ટમેન્ટ બેન્કિંગ અને ઇક્વિટી",
        "dept.Lawyers & Legal Studies (LLB/LLM)": "વકીલો અને કાનૂની અભ્યાસ (LLB/LLM)",
        "dept.UI/UX & Product Design": "UI/UX અને પ્રોડક્ટ ડિઝાઇન",
        "dept.Graphic Designers & 3D Artists": "ગ્રાફિક ડિઝાઇનર્સ અને 3D કલાકારો",

        // Tribe Chat Room & Sub-Parts (Gujarati)
        "chat.room_title": "ચર્ચા અને મીડિયા રૂમ",
        "chat.which_channel": "આ સમુદાયમાં તમે કયા પેટા-વિષયમાં ચર્ચા કરવા જઈ રહ્યા છો?",
        "chat.select_channel_desc": "કેન્દ્રિત ચર્ચા માટે વિશિષ્ટ ચેનલ પસંદ કરો:",
        "chat.all_channels": "🌟 તમામ ચેનલ્સ",
        "chat.active_channel": "સક્રિય ચેનલ",
        "chat.channel_label": "ચેનલ",
        "chat.msg_placeholder": "આ ચેનલમાં સંદેશ લખો...",
        "chat.send_btn": "સંદેશ મોકલો",
        "chat.attach_image": "📷 ફોટો ફાઇલ જોડો",
        "chat.attach_video": "🎥 વિડિઓ ફાઇલ જોડો",
        "chat.pin_checkbox": "📌 સંદેશ પિન કરો (+૨૦ પ્રતિષ્ઠા)",
        "chat.join_unlock": "સમુદાય સભ્યપદ જરૂરી છે",
        "chat.join_unlock_desc": "ચર્ચા ખંડ અનલૉક કરવા માટે આ સમુદાયમાં જોડાઓ!",
        "chat.unlock_btn": "ચેટ અનલૉક કરવા માટે સમુદાયમાં જોડાઓ",
        "chat.active_members": "🟢 સક્રિય સમુદાય સભ્યો",
        "chat.back_btn": "← મારા સમુદાયો પર પાછા",
        "chat.joined_leave": "✓ જોડાયેલા છો (છોડો)",
        "chat.join_tribe": "➕ સમુદાયમાં જોડાઓ",
        "chat.available_channels": "આ સમુદાયમાં ઉપલબ્ધ ચર્ચા ચેનલો:",

        // Footer
        "footer.rights": "© ૨૦૨૬ FindMyTribe. વિદ્યાર્થીઓ અને વ્યાવસાયિકો માટે નિર્મિત."
    }
};

// ==========================================
// COMPREHENSIVE TEXT & PHRASE TRANSLATION DICTIONARY
// Catches and translates any text on the page automatically
// ==========================================
var autoPhraseMap = {
    hi: {
        "Account Settings ⚙️": "खाता सेटिंग्स ⚙️",
        "Account Settings": "खाता सेटिंग्स",
        "Update": "अपडेट करें",
        "Customize your workspace experience and preferences.": "अपनी सेटिंग्स और प्राथमिकताएं अनुकूलित करें।",
        "Dark Visual Mode": "डार्क मोड",
        "Dark Mode Appearance": "डार्क मोड",
        "Switch between light cyan and dark glassmorphic themes.": "लाइट और डार्क थीम के बीच स्विच करें।",
        "App Interface Language": "ऐप इंटरफ़ेस भाषा",
        "Supports English, Hindi, and Gujarati.": "अंग्रेजी, हिंदी और गुजराती का समर्थन करता है।",
        "Change Password": "पासवर्ड बदलें",
        "Change Account Password": "खाता पासवर्ड बदलें",
        "Update your encrypted MongoDB user password.": "अपना एन्क्रिप्टेड पासवर्ड अपडेट करें।",
        "Current Password": "वर्तमान पासवर्ड",
        "New Password": "नया पासवर्ड",
        "Update Password": "पासवर्ड अपडेट करें",
        "Custom Gemini AI Key (Optional)": "गूगल जेमिनी एआई कुंजी (वैकल्पिक)",
        "Google Gemini REST API Key": "गूगल जेमिनी रेस्ट एपीआई कुंजी",
        "Used for live AI academic tutoring, code debugging, and study explanations.": "लाइव एआई शैक्षणिक ट्यूटरिंग और अध्ययन स्पष्टीकरण के लिए।",
        "Paste your Gemini API key...": "अपनी जेमिनी एपीआई कुंजी दर्ज करें...",
        "Paste your Gemini REST API key (AIzaSy...)": "अपनी जेमिनी रेस्ट एपीआई कुंजी दर्ज करें (AIzaSy...)",
        "Save Key": "कुंजी सहेजें",
        "Save Changes": "परिवर्तन सहेजें",
        "Test Key": "कनेक्शन परीक्षण",
        "Get Free Key ↗": "मुफ़्त कुंजी प्राप्त करें ↗",
        "Student Explorer": "विद्यार्थी अन्वेषक",
        "STUDENT": "विद्यार्थी",
        "USER": "उपयोगकर्ता",
        "ADMIN": "प्रशासक",
        "Novice": "प्रशिक्षु",
        "Explorer": "अन्वेषक",
        "Scholar": "विद्वान",
        "Add New Post": "नया पोस्ट जोड़ें",
        "Reputation Guide": "प्रतिष्ठा मार्गदर्शिका",
        "24-Hour Daily Note": "२४-घंटे का दैनिक नोट",
        "Max 100 Chars": "अधिकतम १०० अक्षर",
        "Write Daily Note": "दैनिक नोट लिखें",
        "Update 24h Daily Note": "२४ घंटे का दैनिक नोट सहेजें",
        "Save Daily Note": "दैनिक नोट सहेजें",
        "Edit Personal Academic Details": "व्यक्तिगत शैक्षणिक विवरण संपादित करें",
        "Username / Display Name": "उपयोगकर्ता नाम",
        "Domain of Study": "अध्ययन का क्षेत्र",
        "Avatar Image URL": "अवतार छवि URL",
        "About Me / Academic Bio": "बायो / शैक्षणिक परिचय",
        "Tell your tribe about your goals...": "अपने समुदाय को अपने लक्ष्यों के बारे में बताएं...",
        "Preferred Language": "पसंदीदा भाषा",
        "Share your daily focus note, goal, or status.": "अपना दैनिक अध्ययन लक्ष्य साझा करें।",
        "AI Academic Assistant": "एआई शैक्षणिक सहायक",
        "Get instant answers to study problems, code bugs, and career advice.": "गूगल जेमिनी द्वारा संचालित अध्ययन और करियर संबंधी सवालों के तुरंत उत्तर पाएं।",
        "Hello! I am your AI study guide. How can I help you today?": "नमस्ते! मैं आपका एआई अध्ययन सहायक हूँ। आज मैं आपकी क्या मदद कर सकता हूँ?",
        "Ask AI anything...": "जेमिनी एआई से कुछ भी पूछें...",
        "Ask Gemini AI anything": "जेमिनी एआई से कुछ भी पूछें",
        "Send Message": "संदेश भेजें",
        "Send": "भेजें",
        "In-App Academic Reader (No External Redirect)": "इन-ऐप अकादमिक पाठक (कोई बाहरी रीडायरेक्ट नहीं)",
        "Academic Overview": "अकादमिक अवलोकन",
        "Comprehensive reference article and concept summary": "विस्तृत वैचारिक संदर्भ एवं अध्ययन सारांश",
        "Copy Summary": "सारांश कॉपी करें",
        "Key Conceptual Takeaways": "मुख्य वैचारिक बिंदु",
        "Ask Gemini AI to Elaborate": "जेमिनी एआई से विस्तृत विवरण पूछें",
        "High-Yield Notes & Cheatsheets": "महत्वपूर्ण परीक्षा नोट्स और चीटशीट",
        "Curated exam revision points, formula breakdowns, and best practices.": "त्वरित परीक्षा पुनरावलोकन बिंदु, सूत्र और सर्वोत्तम अभ्यास।",
        "Copy Revision Note": "नोट कॉपी करें",
        "Native In-App Lecture Player": "इन-ऐप व्याख्यान प्लेयर",
        "Ad-Free Clean View": "स्वच्छ विज्ञापन-मुक्त दृश्य",
        "Focus Mode": "फ़ोकस मोड",
        "Curated Lecture Playlist": "व्याख्यान सूची",
        "Click any video to switch player instantly": "किसी भी व्याख्यान को तुरंत देखने के लिए क्लिक करें",
        "Watch In-App": "इन-ऐप देखें",
        "Joined Tribes": "जुड़े समुदाय",
        "Study Hours": "अध्ययन घंटे",
        "Discussion Posts": "चर्चा संदेश",
        "Reputation Points": "प्रतिष्ठा अंक",
        "Tribes": "समुदाय",
        "Hrs": "घंटे",
        "Posts": "संदेश",
        "Pts": "अंक",
        "Dashboard": "डैशबोर्ड",
        "My Tribes": "मेरे समुदाय",
        "Discover Tribes": "समुदाय खोजें",
        "Discover": "समुदाय खोजें",
        "Study Resource Hub": "अध्ययन संसाधन केंद्र",
        "Study Hub": "अध्ययन केंद्र",
        "AI Assistant": "एआई सहायक",
        "Profile": "प्रोफ़ाइल",
        "Settings": "सेटिंग्स",
        "Notifications": "अधिसूचनाएं",
        "Logout": "लॉगआउट",

        // Tribe & Community Names (Hindi Auto-Phrase)
        "Java Developers": "जावा डेवलपर्स",
        "Python & AI Enthusiasts": "पायथन और एआई उत्साही",
        "BTech CSE & IT": "बीटेक सीएसई और आईटी",
        "Full Stack Web Developers": "फुल स्टैक वेब डेवलपर्स",
        "Data Science & Big Data": "डेटा साइंस और बिग डेटा",
        "Cybersecurity & Ethical Hacking": "साइबर सुरक्षा और एथिकल हैकिंग",
        "Cloud & DevOps (AWS/Azure)": "क्लाउड और डेवऑप्स (एडब्ल्यूएस/एज़्योर)",
        "Mobile App Dev (Flutter/React Native)": "मोबाइल ऐप विकास (फ्लटर/रिएक्ट नेटिव)",
        "Blockchain & Web3": "ब्लॉकचेन और वेब३",
        "Doctors & MBBS Scholars": "डॉक्टर्स और एमबीबीएस विद्वान",
        "Dental Sciences (BDS/MDS)": "दंत चिकित्सा विज्ञान (बीडीएस/एमडीएस)",
        "Pharmacy & Pharmacology": "फार्मेसी और फार्माकोलॉजी",
        "Nursing & Healthcare Leaders": "नर्सिंग और स्वास्थ्य सेवा लीडर्स",
        "Civil Engineering & Architecture": "सिविल इंजीनियरिंग और वास्तुकला",
        "Mechanical & Automobile Engineers": "मैकेनिकल और ऑटोमोबाइल इंजीनियर्स",
        "Electrical & Electronics (EEE/ECE)": "इलेक्ट्रिकल और इलेक्ट्रॉनिक्स (ईईई/ईसीई)",
        "MBA & Business Administration": "एमबीए और बिजनेस एडमिनिस्ट्रेशन",
        "Digital Marketing & Growth": "डिजिटल मार्केटिंग और ग्रोथ",
        "Chartered Accountants (CA)": "चार्टर्ड एकाउंटेंट्स (सीए)",
        "Investment Banking & Equity": "इन्वेस्टमेंट बैंकिंग और इक्विटी",
        "Lawyers & Legal Studies (LLB/LLM)": "वकील और विधि अध्ययन (एलएलबी/एलएलएम)",
        "UI/UX & Product Design": "यूआई/यूएक्स और उत्पाद डिज़ाइन",
        "Graphic Designers & 3D Artists": "ग्राफिक डिजाइनर्स और ३डी कलाकार",

        // Domain Categories (Hindi)
        "IT & Software": "आईटी और सॉफ्टवेयर",
        "Medical & MBBS": "मेडिकल और एमबीबीएस",
        "Engineering": "इंजीनियरिंग",
        "Business & MBA": "बिजनेस और एमबीए",
        "Finance & CA": "वित्त और सीए",
        "Law & Legal": "कानून और विधि",
        "Design & UI/UX": "डिज़ाइन और UI/UX",
        "General": "सामान्य",
        "Academic & Professional": "शैक्षणिक और व्यावसायिक",

        // Community & Discussion phrases (Hindi)
        "Discussion & Media Room": "चर्चा और मीडिया कक्ष",
        "Tribe Membership Required": "समुदाय सदस्यता आवश्यक है",
        "Active Tribe Members": "सक्रिय समुदाय सदस्य",
        "Open Room": "कक्ष खोलें",
        "Joined": "जुड़े हुए",
        "Join": "जुड़ें",
        "Join Tribe": "समुदाय में जुड़ें",
        "Joined Tribe (Leave)": "जुड़े हुए हैं (छोड़ें)",
        "Select Target Tribe / Community": "लक्षित समुदाय / ट्राइब चुनें",
        "members enrolled": "सदस्य नामांकित"
    },
    gu: {
        "Account Settings ⚙️": "ખાતા સેટિંગ્સ ⚙️",
        "Account Settings": "ખાતા સેટિંગ્સ",
        "Update": "અપડેટ કરો",
        "Customize your workspace experience and preferences.": "તમારી સેટિંગ્સ અને પસંદગીઓ કસ્ટમાઇઝ કરો.",
        "Dark Visual Mode": "ડાર્ક મોડ",
        "Dark Mode Appearance": "ડાર્ક મોડ દેખાવ",
        "Switch between light cyan and dark glassmorphic themes.": "લાઇટ અને ડાર્ક થીમ્સ વચ્ચે સ્વિચ કરો.",
        "App Interface Language": "એપ ઈન્ટરફેસ ભાષા",
        "Supports English, Hindi, and Gujarati.": "અંગ્રેજી, હિન્દી અને ગુજરાતીને સપોર્ટ કરે છે.",
        "Change Password": "પાસવર્ડ બદલો",
        "Change Account Password": "ખાતાનો પાસવર્ડ બદલો",
        "Update your encrypted MongoDB user password.": "તમારો પાસવર્ડ અપડેટ કરો.",
        "Current Password": "હાલનો પાસવર્ડ",
        "New Password": "નવો પાસવર્ડ",
        "Update Password": "પાસવર્ડ અપડેટ કરો",
        "Custom Gemini AI Key (Optional)": "Google Gemini AI કી (વૈકલ્પિક)",
        "Google Gemini REST API Key": "Google Gemini REST API કી",
        "Used for live AI academic tutoring, code debugging, and study explanations.": "લાઈવ AI શૈક્ષણિક ટ્યુટરિંગ અને કોડ ડિબગિંગ માટે.",
        "Paste your Gemini API key...": "તમારી Gemini API કી પેસ્ટ કરો...",
        "Paste your Gemini REST API key (AIzaSy...)": "તમારી Gemini REST API કી પેસ્ટ કરો (AIzaSy...)",
        "Save Key": "કી સાચવો",
        "Save Changes": "ફેરફારો સાચવો",
        "Test Key": "કનેક્શન ટેસ્ટ કરો",
        "Get Free Key ↗": "મફત કી મેળવો ↗",
        "Student Explorer": "વિદ્યાર્થી સંશોધક",
        "STUDENT": "વિદ્યાર્થી",
        "USER": "વપરાશકર્તા",
        "ADMIN": "સંચાલક",
        "Novice": "નવાગંતુક",
        "Explorer": "સંશોધક",
        "Scholar": "વિદ્વાન",
        "Add New Post": "નવી પોસ્ટ ઉમેરો",
        "Reputation Guide": "પ્રતિષ્ઠા માર્ગદર્શિકા",
        "24-Hour Daily Note": "૨૪-કલાક દૈનિક સ્થિતિ નોંધ",
        "Max 100 Chars": "મહત્તમ ૧૦૦ અક્ષરો",
        "Write Daily Note": "દૈનિક નોંધ લખો",
        "Update 24h Daily Note": "૨૪ કલાકની દૈનિક નોંધ સાચવો",
        "Save Daily Note": "દૈનિક નોંધ સાચવો",
        "Edit Personal Academic Details": "વ્યક્તિગત શૈક્ષણિક વિગતો સંપાદિત કરો",
        "Username / Display Name": "વપરાશકર્તા નામ",
        "Domain of Study": "અભ્યાસનું ક્ષેત્ર",
        "Avatar Image URL": "અવતાર છબી URL",
        "About Me / Academic Bio": "બાયો / શૈક્ષણિક પરિચય",
        "Tell your tribe about your goals...": "તમારા સમુદાયને તમારા લક્ષ્યો વિશે જણાવો...",
        "Preferred Language": "પસંદગીની ભાષા",
        "Share your daily focus note, goal, or status.": "તમારો દૈનિક અભ્યાસ લક્ષ્ય શેર કરો.",
        "AI Academic Assistant": "AI શૈક્ષણિક સહાયક",
        "Get instant answers to study problems, code bugs, and career advice.": "Google Gemini દ્વારા સંચાલિત પ્રશ્નોના ત્વરિત જવાબો મેળવો.",
        "Hello! I am your AI study guide. How can I help you today?": "નમસ્તે! હું તમારો AI અભ્યાસ માર્ગદર્શક છું. આજે હું તમને કેવી રીતે મદદ કરી શકું?",
        "Ask AI anything...": "Gemini AI ને કંઈપણ પૂછો...",
        "Ask Gemini AI anything": "Gemini AI ને કંઈપણ પૂછો",
        "Send Message": "સંદેશ મોકલો",
        "Send": "મોકલો",
        "In-App Academic Reader (No External Redirect)": "ઇન-એપ એકેડેમિક રીડર (કોઈ બાહ્ય રીડાયરેક્ટ નહીં)",
        "Academic Overview": "એકેડેમિક ઝાંખી",
        "Comprehensive reference article and concept summary": "વિગતવાર સંદર્ભ લેખ અને સારાંશ",
        "Copy Summary": "સારાંશ કૉપિ કરો",
        "Key Conceptual Takeaways": "મુખ્ય વૈચારિક મુદ્દાઓ",
        "Ask Gemini AI to Elaborate": "Gemini AI પાસેથી વિગતવાર સમજૂતી મેળવો",
        "High-Yield Notes & Cheatsheets": "મહત્વપૂર્ણ અભ્યાસ નોંધો અને ચીટશીટ",
        "Curated exam revision points, formula breakdowns, and best practices.": "પરીક્ષા પુનરાવર્તન મુદ્દાઓ, સૂત્રો અને શ્રેષ્ઠ પદ્ધતિઓ.",
        "Copy Revision Note": "નોંધ કૉપિ કરો",
        "Native In-App Lecture Player": "ઇન-એપ વ્યાખ્યાન પ્લેયર",
        "Ad-Free Clean View": "સ્વચ્છ જાહેરાત-મુક્ત વ્યુ",
        "Focus Mode": "ફોકસ મોડ",
        "Curated Lecture Playlist": "વ્યાખ્યાન સૂચિ",
        "Click any video to switch player instantly": "તરત જ વ્યાખ્યાન જોવા માટે ક્લિક કરો",
        "Watch In-App": "ઇન-એપ જુઓ",
        "Joined Tribes": "જોડાયેલા સમુદાયો",
        "Study Hours": "અભ્યાસ કલાકો",
        "Discussion Posts": "ચર્ચા સંદેશાઓ",
        "Reputation Points": "પ્રતિષ્ઠા પોઇન્ટ્સ",
        "Tribes": "સમુદાયો",
        "Hrs": "કલાકો",
        "Posts": "સંદેશાઓ",
        "Pts": "પોઈન્ટ્સ",
        "Dashboard": "ડેશબોર્ડ",
        "My Tribes": "મારા સમુદાયો",
        "Discover Tribes": "સમુદાયો શોધો",
        "Discover": "સમુદાયો શોધો",
        "Study Resource Hub": "અભ્યાસ સંસાધન કેન્દ્ર",
        "Study Hub": "અભ્યાસ કેન્દ્ર",
        "AI Assistant": "AI સહાયક",
        "Profile": "પ્રોફાઇલ",
        "Notifications": "સૂચનાઓ",
        "Logout": "લૉગ આઉટ",

        // Tribe & Community Names (Gujarati Auto-Phrase)
        "Java Developers": "જાવા ડેવલપર્સ",
        "Python & AI Enthusiasts": "પાયથોન અને AI ઉત્સાહીઓ",
        "BTech CSE & IT": "બીટેક સીએસઈ અને આઈટી",
        "Full Stack Web Developers": "ફુલ સ્ટેક વેબ ડેવલપર્સ",
        "Data Science & Big Data": "ડેટા સાયન્સ અને બિગ ડેટા",
        "Cybersecurity & Ethical Hacking": "સાયબર સુરક્ષા અને એથિકલ હેકિંગ",
        "Cloud & DevOps (AWS/Azure)": "ક્લાઉડ અને ડેવઓપ્સ (AWS/Azure)",
        "Mobile App Dev (Flutter/React Native)": "મોબાઇલ એપ ડેવલપમેન્ટ (ફ્લટર/રિએક્ટ નેટિવ)",
        "Blockchain & Web3": "બ્લોકચેન અને વેબ૩",
        "Doctors & MBBS Scholars": "ડોક્ટર્સ અને MBBS વિદ્વાનો",
        "Dental Sciences (BDS/MDS)": "દંત વિજ્ઞાન (BDS/MDS)",
        "Pharmacy & Pharmacology": "ફાર્મસી અને ફાર્માકોલોજી",
        "Nursing & Healthcare Leaders": "નર્સિંગ અને હેલ્થકેર લીડર્સ",
        "Civil Engineering & Architecture": "સિવિલ એન્જિનિયરિંગ અને આર્કિટેક્ચર",
        "Mechanical & Automobile Engineers": "મિકેનિકલ અને ઓટોમોબાઈલ એન્જિનિયર્સ",
        "Electrical & Electronics (EEE/ECE)": "ઇલેક્ટ્રિકલ અને ઇલેક્ટ્રોનિક્સ (EEE/ECE)",
        "MBA & Business Administration": "MBA અને બિઝનેસ એડમિનિસ્ટ્રેશન",
        "Digital Marketing & Growth": "ડિજિટલ માર્કેટિંગ અને ગ્રોથ",
        "Chartered Accountants (CA)": "ચાર્ટર્ડ એકાઉન્ટન્ટ્સ (CA)",
        "Investment Banking & Equity": "ઇન્વેસ્ટમેન્ટ બેન્કિંગ અને ઇક્વિટી",
        "Lawyers & Legal Studies (LLB/LLM)": "વકીલો અને કાનૂની અભ્યાસ (LLB/LLM)",
        "UI/UX & Product Design": "UI/UX અને પ્રોડક્ટ ડિઝાઇન",
        "Graphic Designers & 3D Artists": "ગ્રાફિક ડિઝાઇનર્સ અને 3D કલાકારો",

        // Domain Categories (Gujarati)
        "IT & Software": "IT અને સોફ્ટવેર",
        "Medical & MBBS": "મેડિકલ અને MBBS",
        "Engineering": "એન્જિનિયરિંગ",
        "Business & MBA": "બિઝનેસ અને MBA",
        "Finance & CA": "નાણાં અને CA",
        "Law & Legal": "કાયદો અને લીગલ",
        "Design & UI/UX": "ડિઝાઇન અને UI/UX",
        "General": "સામાન્ય",
        "Academic & Professional": "શૈક્ષણિક અને વ્યવસાયિક",

        // Community & Discussion phrases (Gujarati)
        "Discussion & Media Room": "ચર્ચા અને મીડિયા રૂમ",
        "Tribe Membership Required": "સમુદાય સભ્યપદ જરૂરી છે",
        "Active Tribe Members": "સક્રિય સમુદાય સભ્યો",
        "Open Room": "રૂમ ખોલો",
        "Joined": "જોડાયેલા",
        "Join": "જોડાઓ",
        "Join Tribe": "સમુદાયમાં જોડાઓ",
        "Joined Tribe (Leave)": "જોડાયેલા છો (છોડો)",
        "Select Target Tribe / Community": "લક્ષ્ય સમુદાય પસંદ કરો",
        "members enrolled": "સભ્યો નોંધાયેલા"
    }
};

// ==========================================
// TRIBE & CATEGORY TRANSLATION GLOBAL DICTIONARY & HELPERS
// ==========================================
var TRIBE_TRANSLATIONS = {
    hi: {
        "Java Developers": "जावा डेवलपर्स",
        "Python & AI Enthusiasts": "पायथन और एआई उत्साही",
        "BTech CSE & IT": "बीटेक सीएसई और आईटी",
        "Full Stack Web Developers": "फुल स्टैक वेब डेवलपर्स",
        "Data Science & Big Data": "डेटा साइंस और बिग डेटा",
        "Cybersecurity & Ethical Hacking": "साइबर सुरक्षा और एथिकल हैकिंग",
        "Cloud & DevOps (AWS/Azure)": "क्लाउड और डेवऑप्स (एडब्ल्यूएस/एज़्योर)",
        "Mobile App Dev (Flutter/React Native)": "मोबाइल ऐप विकास (फ्लटर/रिएक्ट नेटिव)",
        "Blockchain & Web3": "ब्लॉकचेन और वेब३",
        "Doctors & MBBS Scholars": "डॉक्टर्स और एमबीबीएस विद्वान",
        "Dental Sciences (BDS/MDS)": "दंत चिकित्सा विज्ञान (बीडीएस/एमडीएस)",
        "Pharmacy & Pharmacology": "फार्मेसी और फार्माकोलॉजी",
        "Nursing & Healthcare Leaders": "नर्सिंग और स्वास्थ्य सेवा लीडर्स",
        "Civil Engineering & Architecture": "सिविल इंजीनियरिंग और वास्तुकला",
        "Mechanical & Automobile Engineers": "मैकेनिकल और ऑटोमोबाइल इंजीनियर्स",
        "Electrical & Electronics (EEE/ECE)": "इलेक्ट्रिकल और इलेक्ट्रॉनिक्स (ईईई/ईसीई)",
        "MBA & Business Administration": "एमबीए और बिजनेस एडमिनिस्ट्रेशन",
        "Digital Marketing & Growth": "डिजिटल मार्केटिंग और ग्रोथ",
        "Chartered Accountants (CA)": "चार्टर्ड एकाउंटेंट्स (सीए)",
        "Investment Banking & Equity": "इन्वेस्टमेंट बैंकिंग और इक्विटी",
        "Lawyers & Legal Studies (LLB/LLM)": "वकील और विधि अध्ययन (एलएलबी/एलएलएम)",
        "UI/UX & Product Design": "यूआई/यूएक्स और उत्पाद डिज़ाइन",
        "Graphic Designers & 3D Artists": "ग्राफिक डिजाइनर्स और ३डी कलाकार"
    },
    gu: {
        "Java Developers": "જાવા ડેવલપર્સ",
        "Python & AI Enthusiasts": "પાયથોન અને AI ઉત્સાહીઓ",
        "BTech CSE & IT": "બીટેક સીએસઈ અને આઈટી",
        "Full Stack Web Developers": "ફુલ સ્ટેક વેબ ડેવલપર્સ",
        "Data Science & Big Data": "ડેટા સાયન્સ અને બિગ ડેટા",
        "Cybersecurity & Ethical Hacking": "સાયબર સુરક્ષા અને એથિકલ હેકિંગ",
        "Cloud & DevOps (AWS/Azure)": "ક્લાઉડ અને ડેવઓપ્સ (AWS/Azure)",
        "Mobile App Dev (Flutter/React Native)": "મોબાઇલ એપ ડેવલપમેન્ટ (ફ્લટર/રિએક્ટ નેટિવ)",
        "Blockchain & Web3": "બ્લોકચેન અને વેબ૩",
        "Doctors & MBBS Scholars": "ડોક્ટર્સ અને MBBS વિદ્વાનો",
        "Dental Sciences (BDS/MDS)": "દંત વિજ્ઞાન (BDS/MDS)",
        "Pharmacy & Pharmacology": "ફાર્મસી અને ફાર્માકોલોજી",
        "Nursing & Healthcare Leaders": "નર્સિંગ અને હેલ્થકેર લીડર્સ",
        "Civil Engineering & Architecture": "સિવિલ એન્જિનિયરિંગ અને આર્કિટેક્ચર",
        "Mechanical & Automobile Engineers": "મિકેનિકલ અને ઓટોમોબાઈલ એન્જિનિયર્સ",
        "Electrical & Electronics (EEE/ECE)": "ઇલેક્ટ્રિકલ અને ઇલેક્ટ્રોનિક્સ (EEE/ECE)",
        "MBA & Business Administration": "MBA અને બિઝનેસ એડમિનિસ્ટ્રેશન",
        "Digital Marketing & Growth": "ડિજિટલ માર્કેટિંગ અને ગ્રોથ",
        "Chartered Accountants (CA)": "ચાર્ટર્ડ એકાઉન્ટન્ટ્સ (CA)",
        "Investment Banking & Equity": "ઇન્વેસ્ટમેન્ટ બેન્કિંગ અને ઇક્વિટી",
        "Lawyers & Legal Studies (LLB/LLM)": "વકીલો અને કાનૂની અભ્યાસ (LLB/LLM)",
        "UI/UX & Product Design": "UI/UX અને પ્રોડક્ટ ડિઝાઇન",
        "Graphic Designers & 3D Artists": "ગ્રાફિક ડિઝાઇનર્સ અને 3D કલાકારો"
    }
};

var CATEGORY_TRANSLATIONS = {
    hi: {
        "IT & Software": "आईटी और सॉफ्टवेयर",
        "Medical & MBBS": "मेडिकल और एमबीबीएस",
        "Engineering": "इंजीनियरिंग",
        "Business & MBA": "बिजनेस और एमबीए",
        "Finance & CA": "वित्त और सीए",
        "Law & Legal": "कानून और विधि",
        "Design & UI/UX": "डिज़ाइन और UI/UX",
        "General": "सामान्य",
        "Academic & Professional": "शैक्षणिक और व्यावसायिक"
    },
    gu: {
        "IT & Software": "IT અને સોફ્ટવેર",
        "Medical & MBBS": "મેડિકલ અને MBBS",
        "Engineering": "એન્જિનિયરિંગ",
        "Business & MBA": "બિઝનેસ અને MBA",
        "Finance & CA": "નાણાં અને CA",
        "Law & Legal": "કાયદો અને લીગલ",
        "Design & UI/UX": "ડિઝાઇન અને UI/UX",
        "General": "સામાન્ય",
        "Academic & Professional": "શૈક્ષણિક અને વ્યવસાયિક"
    }
};

function translateDepartmentName(name) {
    if (!name) return '';
    var lang = typeof getLanguage === 'function' ? getLanguage() : (localStorage.getItem('app_language') || 'en');
    if (TRIBE_TRANSLATIONS[lang] && TRIBE_TRANSLATIONS[lang][name]) {
        return TRIBE_TRANSLATIONS[lang][name];
    }
    if (typeof translations !== 'undefined' && translations[lang] && translations[lang]['dept.' + name]) {
        return translations[lang]['dept.' + name];
    }
    return name;
}
if (typeof window !== 'undefined') window.translateDepartmentName = translateDepartmentName;

function translateCategoryName(cat) {
    if (!cat) return '';
    var lang = typeof getLanguage === 'function' ? getLanguage() : (localStorage.getItem('app_language') || 'en');
    if (CATEGORY_TRANSLATIONS[lang] && CATEGORY_TRANSLATIONS[lang][cat]) {
        return CATEGORY_TRANSLATIONS[lang][cat];
    }
    return cat;
}
if (typeof window !== 'undefined') window.translateCategoryName = translateCategoryName;

// ==========================================
// NUMERAL / NUMBER TRANSLATION HELPER
// Translates 0-9 to Devanagari (Hindi) or Gujarati Digits
// ==========================================
function translateNumbers(str, lang) {
    if (!str) return str;
    const s = String(str);
    if (lang === 'hi') {
        const devanagari = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
        return s.replace(/[0-9]/g, d => devanagari[parseInt(d)]);
    }
    if (lang === 'gu') {
        const gujarati = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];
        return s.replace(/[0-9]/g, d => gujarati[parseInt(d)]);
    }
    return s;
}

function getLanguage() {
    return localStorage.getItem('app_language') || 'en';
}

function setLanguage(langCode) {
    if (!translations[langCode]) return;
    localStorage.setItem('app_language', langCode);
    if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.lang = langCode;
    }
    translatePage();
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
        const evt = (typeof CustomEvent !== 'undefined')
            ? new CustomEvent('languageChanged', { detail: { lang: langCode } })
            : { type: 'languageChanged', detail: { lang: langCode } };
        window.dispatchEvent(evt);
    }
}

function t(key, defaultText = '') {
    const lang = getLanguage();
    if (translations[lang] && translations[lang][key]) {
        return translations[lang][key];
    }
    if (translations.en && translations.en[key]) {
        return translations.en[key];
    }
    return defaultText || key;
}

// Deep DOM Phrase Scanner & Translator
function scanAndTranslateTextNodes(rootElem, lang) {
    if (lang === 'en' || !autoPhraseMap[lang]) return;
    if (typeof document === 'undefined' || typeof document.createTreeWalker !== 'function') return;
    const map = autoPhraseMap[lang];
    const filter = (typeof NodeFilter !== 'undefined' && NodeFilter.SHOW_TEXT) ? NodeFilter.SHOW_TEXT : 4;

    const walker = document.createTreeWalker(
        rootElem || document.body,
        filter,
        null,
        false
    );
    let node;
    while ((node = walker.nextNode())) {
        const parentTag = node.parentElement ? node.parentElement.tagName.toLowerCase() : '';
        if (parentTag === 'script' || parentTag === 'style' || parentTag === 'code') continue;

        let txt = node.nodeValue.trim();
        if (txt && map[txt]) {
            node.nodeValue = node.nodeValue.replace(txt, map[txt]);
        } else if (txt) {
            for (const [enPhrase, localized] of Object.entries(map)) {
                if (txt.includes(enPhrase)) {
                    node.nodeValue = node.nodeValue.replace(new RegExp(escapeRegExp(enPhrase), 'g'), localized);
                }
            }
        }

        // Apply numeral translations
        if (lang === 'hi' || lang === 'gu') {
            node.nodeValue = translateNumbers(node.nodeValue, lang);
        }
    }
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function translatePage() {
    const lang = getLanguage();
    document.documentElement.lang = lang;
    
    // 1. Translate elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(elem => {
        const key = elem.getAttribute('data-i18n');
        let text = '';
        if (translations[lang] && translations[lang][key]) {
            text = translations[lang][key];
        } else if (translations.en && translations.en[key]) {
            text = translations.en[key];
        }
        if (text) {
            if (lang === 'hi' || lang === 'gu') {
                text = translateNumbers(text, lang);
            }
            elem.innerHTML = text;
        }
    });

    // 2. Translate attributes with data-i18n-placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(elem => {
        const key = elem.getAttribute('data-i18n-placeholder');
        let text = '';
        if (translations[lang] && translations[lang][key]) {
            text = translations[lang][key];
        } else if (translations.en && translations.en[key]) {
            text = translations.en[key];
        }
        if (text) {
            elem.placeholder = text;
        }
    });

    // 3. Scan placeholders without data attributes and translate them
    if (lang !== 'en' && autoPhraseMap[lang]) {
        const map = autoPhraseMap[lang];
        document.querySelectorAll('input, textarea').forEach(inp => {
            const ph = inp.placeholder ? inp.placeholder.trim() : '';
            if (ph && map[ph]) {
                inp.placeholder = map[ph];
            } else if (ph) {
                for (const [enPhrase, localized] of Object.entries(map)) {
                    if (ph.includes(enPhrase)) {
                        inp.placeholder = ph.replace(new RegExp(escapeRegExp(enPhrase), 'g'), localized);
                    }
                }
            }
        });
    }

    // 4. Run deep text-node scanner across the entire body
    scanAndTranslateTextNodes(document.body, lang);

    // 5. Update language dropdowns
    document.querySelectorAll('.lang-select-dropdown').forEach(select => {
        select.value = lang;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    translatePage();
});
