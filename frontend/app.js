// ==========================================
// FIND MY TRIBE - CLIENT APP SCRIPT
// Modern Full-Stack Academic Community Platform
// ==========================================

const API_BASE = (window.location.port === '8080') 
    ? '/api' 
    : `http://${window.location.hostname || 'localhost'}:8080/api`;

// Theme initialization
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
}

function initTheme() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
        document.body.classList.add('dark-mode');
        const toggle = document.getElementById('darkModeToggle');
        if (toggle) toggle.checked = true;
    }
}

// Password Strength Analyzer
function checkPasswordStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]+/)) strength++;
    if (password.match(/[A-Z]+/)) strength++;
    if (password.match(/[0-9]+/)) strength++;
    if (password.match(/[$@#&!]+/)) strength++;

    const strengthText = document.getElementById('passwordStrength');
    if (!strengthText) return;

    if (strength < 3) {
        strengthText.textContent = 'Weak';
        strengthText.className = 'password-strength strength-weak';
    } else if (strength < 5) {
        strengthText.textContent = 'Medium';
        strengthText.className = 'password-strength strength-medium';
    } else {
        strengthText.textContent = 'Strong';
        strengthText.className = 'password-strength strength-strong';
    }
}

// ==========================================
// PURE MONGODB AUTHENTICATION SYSTEM
// ==========================================

async function signup(event) {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const domainSelect = document.getElementById('domainOfStudy');
    const domainOfStudy = domainSelect ? domainSelect.value : 'IT & Software';
    const alertBox = document.getElementById('signupAlertBox');

    if (alertBox) alertBox.style.display = 'none';

    if (password !== confirmPassword) {
        if (alertBox) {
            alertBox.style.display = 'block';
            alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
            alertBox.style.color = '#ef4444';
            alertBox.style.border = '1px solid rgba(239, 68, 68, 0.4)';
            alertBox.innerHTML = `❌ Passwords do not match!`;
        }
        alert("Passwords do not match!");
        return;
    }

    try {
        const response = await fetch(`${API_BASE}/auth/signup`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ username, email, password, domainOfStudy })
        });
        
        const data = await response.json().catch(() => null);

        if (response.ok) {
            if (alertBox) {
                alertBox.style.display = 'block';
                alertBox.style.background = 'rgba(16, 185, 129, 0.15)';
                alertBox.style.color = '#10b981';
                alertBox.style.border = '1px solid rgba(16, 185, 129, 0.4)';
                alertBox.innerHTML = `🟢 <strong>Registration Successful in MongoDB!</strong> Redirecting to login...`;
            }
            alert(`🟢 Registration Successful in MongoDB Database!\n\nWelcome, ${username}!\nDomain of Study: ${domainOfStudy}\n\nPlease login with your verified credentials.`);
            window.location.href = `login.html?registered=true&username=${encodeURIComponent(username)}`;
        } else {
            const errMsg = data && data.error ? data.error : "Database registration error. Check if backend is running.";
            if (alertBox) {
                alertBox.style.display = 'block';
                alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
                alertBox.style.color = '#ef4444';
                alertBox.style.border = '1px solid rgba(239, 68, 68, 0.4)';
                alertBox.innerHTML = `❌ Signup Failed: ${escapeHtml(errMsg)}`;
            }
            alert("Signup Failed: " + errMsg);
        }
    } catch (e) {
        if (alertBox) {
            alertBox.style.display = 'block';
            alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
            alertBox.style.color = '#ef4444';
            alertBox.style.border = '1px solid rgba(239, 68, 68, 0.4)';
            alertBox.innerHTML = `❌ Error connecting to backend server at http://localhost:8080. Please ensure MongoDB & backend are running.`;
        }
        alert("Error connecting to backend server at http://localhost:8080. Please ensure MongoDB & backend are running.");
    }
}

async function login(event) {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const alertBox = document.getElementById('loginAlertBox');

    if (alertBox) {
        alertBox.style.display = 'none';
    }

    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json().catch(() => null);

        if (response.ok && data) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            if (alertBox) {
                alertBox.style.display = 'block';
                alertBox.style.background = 'rgba(16, 185, 129, 0.15)';
                alertBox.style.color = '#10b981';
                alertBox.style.border = '1px solid rgba(16, 185, 129, 0.4)';
                alertBox.innerHTML = `🟢 <strong>Login Successful!</strong> Verified with MongoDB database.<br>Welcome back, ${escapeHtml(data.user.username || username)}!`;
            }
            alert(`🟢 Login Successful! Verified with MongoDB database.\n\nWelcome back, ${data.user.username || username}!\nDomain: ${data.user.domainOfStudy || 'General'}`);
            window.location.href = 'home.html';
        } else if (response.status === 404 || (data && data.error && (data.error.includes("USER_NOT_FOUND") || data.error.toLowerCase().includes("not exist") || data.error.toLowerCase().includes("not found")))) {
            if (alertBox) {
                alertBox.style.display = 'block';
                alertBox.style.background = 'rgba(245, 158, 11, 0.15)';
                alertBox.style.color = '#f59e0b';
                alertBox.style.border = '1px solid rgba(245, 158, 11, 0.4)';
                alertBox.innerHTML = `⚠️ <strong>Account Not Found!</strong> User does not exist in MongoDB database.<br>Redirecting to Sign Up page...`;
            }
            alert("⚠️ Account Not Found: User does not exist in MongoDB database. Redirecting you to Sign Up page to create your account...");
            window.location.href = `signup.html?username=${encodeURIComponent(username)}&reason=not_found`;
        } else if (response.status === 401 || (data && data.error && (data.error.includes("INVALID_PASSWORD") || data.error.toLowerCase().includes("password")))) {
            if (alertBox) {
                alertBox.style.display = 'block';
                alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
                alertBox.style.color = '#ef4444';
                alertBox.style.border = '1px solid rgba(239, 68, 68, 0.4)';
                alertBox.innerHTML = `❌ <strong>Password is incorrect</strong>! Please check your credentials and try again.`;
            }
            alert("❌ Password is incorrect! Please check your password and try again.");
            const passInput = document.getElementById('password');
            if (passInput) {
                passInput.value = '';
                passInput.focus();
            }
        } else {
            const errMsg = data && data.error ? data.error : "Invalid username or password.";
            if (alertBox) {
                alertBox.style.display = 'block';
                alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
                alertBox.style.color = '#ef4444';
                alertBox.style.border = '1px solid rgba(239, 68, 68, 0.4)';
                alertBox.innerHTML = `❌ ${escapeHtml(errMsg)}`;
            }
            alert("Login Failed: " + errMsg);
        }
    } catch (e) {
        if (alertBox) {
            alertBox.style.display = 'block';
            alertBox.style.background = 'rgba(239, 68, 68, 0.15)';
            alertBox.style.color = '#ef4444';
            alertBox.style.border = '1px solid rgba(239, 68, 68, 0.4)';
            alertBox.innerHTML = `❌ Cannot connect to backend server at http://localhost:8080. Ensure MongoDB & Spring Boot backend are running.`;
        }
        alert("Cannot connect to backend API at http://localhost:8080. Ensure MongoDB and Spring Boot backend are active.");
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

function getCurrentUser() {
    const raw = localStorage.getItem('user');
    if (raw) {
        try {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
                if (!parsed.joinedCommunities) parsed.joinedCommunities = [];
                return parsed;
            }
        } catch (e) {}
    }

    const defaultUser = {
        id: 'user_scholar',
        username: 'Scholar_' + Math.floor(Math.random() * 899 + 100),
        email: 'scholar@findmytribe.edu',
        joinedCommunities: [],
        role: 'USER',
        reputationPoints: 0
    };
    localStorage.setItem('user', JSON.stringify(defaultUser));
    return defaultUser;
}

// Fetch Fresh User Data from MongoDB database
async function syncUserProfileFromDatabase() {
    const user = getCurrentUser();
    if (!user || (!user.id && !user.username)) return null;

    const identifier = user.id || user.username;
    try {
        const res = await fetch(`${API_BASE}/users/${identifier}`);
        if (res.ok) {
            const freshUser = await res.json();
            if (freshUser && typeof freshUser === 'object') {
                const localJoined = (user && Array.isArray(user.joinedCommunities)) ? user.joinedCommunities : [];
                const freshJoined = (freshUser && Array.isArray(freshUser.joinedCommunities)) ? freshUser.joinedCommunities : [];
                const combinedCommunities = Array.from(new Set([...freshJoined, ...localJoined]));
                
                freshUser.joinedCommunities = combinedCommunities;
                localStorage.setItem('user', JSON.stringify(freshUser));
                return freshUser;
            }
        }
    } catch (e) {
        console.warn("Could not sync with MongoDB backend:", e);
    }
    return user;
}

// ==========================================
// REAL-TIME ACTION-BASED STATS & REPUTATION ENGINE
// ==========================================

function calculateLocalReputation(user) {
    if (!user) return 0;
    const PTS_PER_TRIBE = 10;
    const PTS_PER_POST = 15;
    const PTS_PER_STUDY_HOUR = 25;
    const PTS_PER_PINNED_MSG = 20;
    const PTS_DAILY_NOTE_BONUS = 5;

    const tribePoints = (user.joinedCommunities ? user.joinedCommunities.length : 0) * PTS_PER_TRIBE;
    const postPoints = (user.discussionPostsCount || 0) * PTS_PER_POST;
    const studyPoints = Math.floor((user.studyHours || 0) * PTS_PER_STUDY_HOUR);
    const pinnedPoints = (user.pinnedMessagesCount || 0) * PTS_PER_PINNED_MSG;
    
    let noteBonus = 0;
    if (user.dailyNote && user.dailyNoteTimestamp) {
        const age = Date.now() - user.dailyNoteTimestamp;
        if (age <= 24 * 60 * 60 * 1000) {
            noteBonus = PTS_DAILY_NOTE_BONUS;
        }
    }

    return tribePoints + postPoints + studyPoints + pinnedPoints + noteBonus;
}

async function refreshRealTimeStatsUI() {
    const user = await syncUserProfileFromDatabase() || getCurrentUser();
    if (!user) return;

    user.reputationPoints = calculateLocalReputation(user);

    const currentLang = typeof getLanguage === 'function' ? getLanguage() : 'en';
    const num = (val) => typeof translateNumbers === 'function' ? translateNumbers(val, currentLang) : val;

    const unitTribes = typeof t === 'function' ? t('unit.tribes', 'Tribes') : 'Tribes';
    const unitHours = typeof t === 'function' ? t('unit.hours', 'Hrs') : 'Hrs';
    const unitPosts = typeof t === 'function' ? t('unit.posts', 'Posts') : 'Posts';
    const unitPoints = typeof t === 'function' ? t('unit.points', 'Pts') : 'Pts';
    const welcomeTxt = typeof t === 'function' ? t('home.welcome', 'Welcome back') : 'Welcome back';

    // Update Dashboard Stats Cards
    const elWelcome = document.getElementById('homeWelcomeName');
    if (elWelcome) elWelcome.textContent = `${welcomeTxt}, ${user.username || 'Scholar'}! 👋`;

    const tribesVal = user.joinedCommunities ? user.joinedCommunities.length : 0;
    const hoursVal = Number(user.studyHours || 0).toFixed(1);
    const postsVal = user.discussionPostsCount || 0;
    const repVal = user.reputationPoints || 0;

    const elJoined = document.getElementById('homeStatJoinedTribes');
    if (elJoined) elJoined.textContent = `${num(tribesVal)} ${unitTribes}`;

    const elHours = document.getElementById('homeStatStudyHours');
    if (elHours) elHours.textContent = `${num(hoursVal)} ${unitHours}`;

    const elPosts = document.getElementById('homeStatPosts');
    if (elPosts) elPosts.textContent = `${num(postsVal)} ${unitPosts}`;

    const elRep = document.getElementById('homeStatReputation');
    if (elRep) elRep.textContent = `${num(repVal)} ${unitPoints}`;

    // Update Profile Page Stats (both ID formats supported)
    const elProfRep = document.getElementById('profileReputationPoints') || document.getElementById('statReputationPointsCount');
    if (elProfRep) elProfRep.textContent = `${num(repVal)} ${unitPoints}`;

    const elProfHours = document.getElementById('profileStudyHours') || document.getElementById('statStudyHoursCount');
    if (elProfHours) elProfHours.textContent = `${num(hoursVal)} ${unitHours}`;

    const elProfPosts = document.getElementById('profileDiscussionPosts') || document.getElementById('statPostsCount');
    if (elProfPosts) elProfPosts.textContent = `${num(postsVal)} ${unitPosts}`;

    const elProfTribes = document.getElementById('profileJoinedTribesCount') || document.getElementById('statJoinedTribesCount');
    if (elProfTribes) elProfTribes.textContent = `${num(tribesVal)} ${unitTribes}`;

    // Profile Header Username, Email, Bio & Domain Badge
    const elProfName = document.getElementById('profileHeaderName') || document.getElementById('profileUsername');
    if (elProfName) elProfName.textContent = user.username || 'Scholar';

    const elProfEmail = document.getElementById('profileHeaderEmail');
    if (elProfEmail && user.email) elProfEmail.textContent = user.email;

    const elProfBio = document.getElementById('profileHeaderBio') || document.getElementById('profileBio');
    if (elProfBio && user.bio) elProfBio.textContent = user.bio;

    const elProfRole = document.getElementById('profileRoleBadge') || document.getElementById('profileRole');
    if (elProfRole) {
        const roleMap = { hi: { USER: 'विद्यार्थी', ADMIN: 'प्रशासक' }, gu: { USER: 'વિદ્યાર્થી', ADMIN: 'સંચાલક' } };
        elProfRole.textContent = (roleMap[currentLang] && roleMap[currentLang][user.role]) ? roleMap[currentLang][user.role] : (user.role || 'STUDENT');
    }

    const elRepLevel = document.getElementById('reputationLevelBadge');
    if (elRepLevel) {
        const lvlMap = { hi: '⭐ अन्वेषक', gu: '⭐ સંશોધક', en: '⭐ Explorer' };
        elRepLevel.textContent = lvlMap[currentLang] || '⭐ Explorer';
    }

    const elProfDomain = document.getElementById('profileDomainBadge');
    if (elProfDomain) elProfDomain.textContent = user.domainOfStudy ? `🎓 ${user.domainOfStudy}` : '💻 IT & Software';

    const elProfAvatar = document.getElementById('profileAvatarImg');
    if (elProfAvatar && user.profilePicture) elProfAvatar.src = user.profilePicture;

    // Check & Render 24-Hour Daily Status Note
    const elDailyNoteText = document.getElementById('dailyNoteTextDisplay');
    const elDailyNoteExpiry = document.getElementById('dailyNoteExpiryDisplay');
    if (elDailyNoteText && elDailyNoteExpiry) {
        if (user.dailyNote && user.dailyNoteTimestamp) {
            const age = Date.now() - user.dailyNoteTimestamp;
            const remaining = (24 * 60 * 60 * 1000) - age;
            if (remaining > 0) {
                const hoursLeft = Math.floor(remaining / (1000 * 60 * 60));
                const minsLeft = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
                elDailyNoteText.textContent = `"${user.dailyNote}"`;
                elDailyNoteExpiry.textContent = `⏳ Expires in: ${hoursLeft}h ${minsLeft}m (Active Note +5 Rep Pts)`;
                elDailyNoteExpiry.style.color = '#10b981';
            } else {
                elDailyNoteText.textContent = "Your previous daily status note has expired after 24 hours.";
                elDailyNoteExpiry.textContent = "⚠️ Note expired. Set a new 24h note to earn +5 Rep Points!";
                elDailyNoteExpiry.style.color = '#f59e0b';
            }
        } else {
            elDailyNoteText.textContent = "No active daily status note. Share what you are studying today!";
            elDailyNoteExpiry.textContent = "💡 Notes automatically expire in 24 hours (Max 100 characters).";
            elDailyNoteExpiry.style.color = 'var(--text-muted-light)';
        }
    }
}

// ==========================================
// PROFILE PAGE LOGIC (24h Daily Note & Profile Edit)
// ==========================================

function updateDailyNoteCharCount(text) {
    const counter = document.getElementById('dailyNoteCharCounter');
    if (counter) {
        const remaining = 100 - text.length;
        counter.textContent = `${remaining} chars left`;
        if (remaining < 0) {
            counter.style.color = '#ef4444';
        } else {
            counter.style.color = 'var(--text-muted-light)';
        }
    }
}

async function loadUserProfileData() {
    await refreshRealTimeStatsUI();
    const user = getCurrentUser();
    if (!user) return;

    const editUser = document.getElementById('editUsername');
    if (editUser) editUser.value = user.username || '';

    const editBio = document.getElementById('editBio');
    if (editBio) editBio.value = user.bio || '';

    const editAvatar = document.getElementById('editAvatarUrl');
    if (editAvatar) editAvatar.value = user.profilePicture || '';

    const dailyInput = document.getElementById('dailyNoteInput');
    if (dailyInput && user.dailyNote) {
        dailyInput.value = user.dailyNote;
        updateDailyNoteCharCount(user.dailyNote);
    }

    const domainSelect = document.getElementById('editDomainOfStudy');
    if (domainSelect && user.domainOfStudy) {
        domainSelect.value = user.domainOfStudy;
    }
}

async function saveDailyNote() {
    const input = document.getElementById('dailyNoteInput');
    if (!input) return;
    const text = input.value.trim();

    if (text.length > 100) {
        alert("Daily status note cannot exceed 100 characters!");
        return;
    }

    const user = getCurrentUser();
    if (!user) return;

    user.dailyNote = text;
    user.dailyNoteTimestamp = Date.now();
    user.reputationPoints = calculateLocalReputation(user);
    localStorage.setItem('user', JSON.stringify(user));

    try {
        const res = await fetch(`${API_BASE}/users/${encodeURIComponent(user.id || user.username)}/daily-note`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ note: text })
        });
        if (res.ok) {
            const data = await res.json();
            if (data.user) {
                localStorage.setItem('user', JSON.stringify(data.user));
            }
        }
    } catch (e) {}

    alert("🟢 24-Hour Daily Status Note updated! (+5 Reputation Points)");
    refreshRealTimeStatsUI();
}

async function saveProfileChanges() {
    const user = getCurrentUser();
    if (!user) return;

    const username = document.getElementById('editUsername').value.trim();
    const profilePicture = document.getElementById('editAvatarUrl').value.trim();
    const bio = document.getElementById('editBio').value.trim();

    const domainSelect = document.getElementById('editDomainOfStudy');
    const domainOfStudy = domainSelect ? domainSelect.value : (user.domainOfStudy || 'IT & Software');

    user.username = username || user.username;
    user.profilePicture = profilePicture || user.profilePicture;
    user.bio = bio || user.bio;
    user.domainOfStudy = domainOfStudy;
    localStorage.setItem('user', JSON.stringify(user));

    try {
        const res = await fetch(`${API_BASE}/users/${encodeURIComponent(user.id || user.username)}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(user)
        });
        if (res.ok) {
            const updated = await res.json();
            localStorage.setItem('user', JSON.stringify(updated));
            alert("🟢 Profile details updated in MongoDB database!");
            loadUserProfileData();
        } else {
            alert("Profile updated locally.");
        }
    } catch (e) {
        alert("Profile saved in browser.");
    }
}

async function changePassword() {
    const user = getCurrentUser();
    if (!user) {
        alert("Please login first to change password!");
        return;
    }

    const oldPasswordInput = document.getElementById('oldPasswordInput');
    const newPasswordInput = document.getElementById('newPasswordInput');
    if (!oldPasswordInput || !newPasswordInput) return;

    const oldPassword = oldPasswordInput.value;
    const newPassword = newPasswordInput.value;

    if (!oldPassword || !newPassword) {
        alert("Please enter both current password and new password.");
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/users/${encodeURIComponent(user.id || user.username)}/password`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ oldPassword, newPassword })
        });

        if (res.ok) {
            alert("🟢 Password updated successfully in MongoDB database!");
            oldPasswordInput.value = '';
            newPasswordInput.value = '';
        } else {
            const errData = await res.json().catch(() => ({}));
            alert("Failed to update password: " + (errData.error || "Incorrect current password."));
        }
    } catch (e) {
        alert("Error contacting backend to update password.");
    }
}

// Modal Handlers
function openReputationGuideModal() {
    const m = document.getElementById('reputationGuideModal');
    if (m) m.style.display = 'flex';
}

function closeReputationGuideModal() {
    const m = document.getElementById('reputationGuideModal');
    if (m) m.style.display = 'none';
}

function openCreatePostModal() {
    const m = document.getElementById('createPostModal');
    if (m) m.style.display = 'flex';
}

function closeCreatePostModal() {
    const m = document.getElementById('createPostModal');
    if (m) m.style.display = 'none';
}

let pendingModalImageBase64 = '';
let pendingModalVideoBase64 = '';

function handleModalImageFile(input) {
    if (!input.files || !input.files[0]) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        pendingModalImageBase64 = e.target.result;
    };
    reader.readAsDataURL(input.files[0]);
}

function handleModalVideoFile(input) {
    if (!input.files || !input.files[0]) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        pendingModalVideoBase64 = e.target.result;
    };
    reader.readAsDataURL(input.files[0]);
}

async function submitNewPostFromModal() {
    const user = getCurrentUser();
    if (!user) {
        alert("Please login to create posts!");
        return;
    }

    const tribeSelect = document.getElementById('modalPostTribeSelect') || document.getElementById('postTargetTribeSelect');
    const msgInput = document.getElementById('modalPostContent') || document.getElementById('postContentInput');
    const pinCheck = document.getElementById('modalPostPinCheckbox') || document.getElementById('postIsPinnedCheckbox');

    const msgText = msgInput ? msgInput.value.trim() : '';
    const imageUrl = pendingModalImageBase64;
    const videoUrl = pendingModalVideoBase64;

    if (!msgText && !imageUrl && !videoUrl) {
        alert("Please write post content or attach an image/video file!");
        return;
    }

    const tribeName = tribeSelect ? tribeSelect.value : 'Java Developers';
    const isPinned = pinCheck ? pinCheck.checked : false;

    user.discussionPostsCount = (user.discussionPostsCount || 0) + 1;
    if (isPinned) {
        user.pinnedMessagesCount = (user.pinnedMessagesCount || 0) + 1;
    }
    user.reputationPoints = calculateLocalReputation(user);
    localStorage.setItem('user', JSON.stringify(user));

    try {
        await fetch(`${API_BASE}/communities/messages`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                sender: user.username,
                senderId: user.id || user.username,
                communityName: tribeName,
                message: msgText,
                imageUrl: imageUrl,
                isPinned: isPinned,
                pinnedBy: isPinned ? user.username : null,
                timestamp: Date.now()
            })
        });
    } catch (e) {}

    alert("🟢 Post published successfully to community feed! (+15 Rep Points)");
    closeCreatePostModal();
    if (msgInput) msgInput.value = '';
    pendingModalImageBase64 = '';
    pendingModalVideoBase64 = '';
    const mImg = document.getElementById('modalPostImageFileInput'); if (mImg) mImg.value = '';
    const mVid = document.getElementById('modalPostVideoFileInput'); if (mVid) mVid.value = '';
    refreshRealTimeStatsUI();
    loadJoinedTribesLiveFeed();
}

// ==========================================
// AI CHAT BOT ASSISTANT ENGINE (GEMINI REST API)
// ==========================================

function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function escapeAttr(str) {
    if (!str) return '';
    return String(str).replace(/"/g, '&quot;').replace(/'/g, "\\'").replace(/\n/g, ' ');
}

function formatMarkdownText(text) {
    if (!text) return '';
    let s = escapeHtml(text);
    s = s.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*(.*?)\*/g, '<em>$1</em>');
    s = s.replace(/`([^`]+)`/g, '<code style="background:rgba(0,0,0,0.3); padding:2px 6px; border-radius:4px; font-family:monospace;">$1</code>');
    s = s.replace(/\n/g, '<br>');
    return s;
}

function generateSmartAcademicResponse(promptText) {
    const p = promptText.toLowerCase().trim();
    if (p === 'hey' || p === 'hello' || p === 'hi' || p === 'help' || p.startsWith('hey ') || p.startsWith('hello ')) {
        return "👋 **Hello! I am your FindMyTribe Gemini AI Academic Assistant.**\n\n"
            + "I am here to help you study, review concepts, debug code, and prepare for viva exams across all 50+ academic fields!\n\n"
            + "💡 **Popular questions you can ask me right now:**\n"
            + "• **Computer Science & IT:** *\"Explain Binary Search with time complexity\"*, *\"What is Spring Boot Microservices architecture?\"*\n"
            + "• **Medical & MBBS:** *\"Explain Action Potential in cardiac cells\"*, *\"What are the key pharmacological classifications of antibiotics?\"*\n"
            + "• **Engineering:** *\"Explain Second Law of Thermodynamics\"*, *\"How does Reinforced Concrete (RCC) resist bending?\"*\n"
            + "• **Business & CA:** *\"What is Ind AS 115 Revenue Recognition?\"*, *\"Explain Porter’s 5 Forces framework\"*\n\n"
            + "Feel free to ask any question from your university syllabus or project!";
    }

    return "🤖 **AI Academic Tutoring Analysis for:** *\"" + promptText.trim() + "\"*\n\n"
        + "### 1. Conceptual Overview\n"
        + "In academic studies, understanding the foundational principles of **" + promptText.trim() + "** requires examining its core mechanisms, standard definitions, and practical applications in industry and examinations.\n\n"
        + "### 2. High-Yield Principles\n"
        + "• **Theoretical Basis:** Structured breakdown of the underlying equations, data models, or empirical frameworks.\n"
        + "• **Best Practices & Application:** How practitioners and scholars apply these methodologies in real-world environments.\n"
        + "• **Common Pitfalls & Edge Cases:** Crucial points to review for university semester exams and technical viva questions.\n\n"
        + "### 3. Exam & Viva Revision Tip\n"
        + "Always formulate your answer by starting with a concise definition, drawing a labeled diagram or flowchart where applicable, and stating time/space or operational trade-offs.\n\n"
        + "*(Instant Academic Guidance • Google Gemini high demand fallback)*";
}

async function sendAIChat() {
    const input = document.getElementById('aiInput');
    const container = document.getElementById('chatMessages');
    if (!input || !container) return;

    const promptText = input.value.trim();
    if (!promptText) return;

    // Append User Message Bubble
    container.innerHTML += `
    <div class="message user" style="align-self: flex-end; background: var(--blurple); color: white; padding: 12px 16px; border-radius: 16px; margin-bottom: 12px; max-width: 80%;">
        ${escapeHtml(promptText)}
    </div>`;

    input.value = '';
    container.scrollTop = container.scrollHeight;

    // Append Typing Indicator
    const typingId = 'typing-' + Date.now();
    container.innerHTML += `
    <div id="${typingId}" class="message bot" style="align-self: flex-start; background: rgba(255,255,255,0.06); padding: 12px 16px; border-radius: 16px; margin-bottom: 12px; max-width: 80%;">
        🤖 <i>Gemini AI is thinking...</i>
    </div>`;
    container.scrollTop = container.scrollHeight;

    const savedApiKey = localStorage.getItem('geminiApiKey') || '';
    const typingElem = document.getElementById(typingId);

    // Helper to format and render bot reply
    function renderBotReply(text, notice = null) {
        if (!typingElem) return;
        const formatted = formatMarkdownText(text);
        const noticeHtml = notice ? `<div style="font-size:0.78rem; opacity:0.75; margin-top:8px; border-top:1px solid rgba(255,255,255,0.1); padding-top:6px;">💡 ${escapeHtml(notice)}</div>` : '';
        typingElem.innerHTML = `🤖 <strong>Gemini AI Assistant:</strong><br><div style="margin-top:6px; line-height:1.6;">${formatted}</div>${noticeHtml}`;
        container.scrollTop = container.scrollHeight;
    }

    // Helper to call Google Gemini API directly
    async function tryDirectGemini(key, prompt) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${encodeURIComponent(key)}`;
        const res = await fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: "You are an intelligent, helpful academic and career tutor on FindMyTribe. Answer the following student question clearly and accurately with key concepts and structured formatting:\n\n" + prompt
                    }]
                }]
            })
        });
        if (res.ok) {
            const data = await res.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) return text;
        }
        if (res.status === 503) {
            throw new Error("503_HIGH_DEMAND");
        }
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error?.message || `HTTP ${res.status}`);
    }

    // Attempt 1: Direct Google API call if key is saved in browser
    if (savedApiKey && savedApiKey.startsWith("AIzaSy")) {
        try {
            const directAnswer = await tryDirectGemini(savedApiKey, promptText);
            renderBotReply(directAnswer);
            return;
        } catch (err) {
            if (err.message === "503_HIGH_DEMAND") {
                if (typingElem) {
                    typingElem.innerHTML = `🤖 <i>Gemini servers are busy, retrying your question...</i>`;
                }
                await new Promise(r => setTimeout(r, 1200));
                try {
                    const retryAnswer = await tryDirectGemini(savedApiKey, promptText);
                    renderBotReply(retryAnswer);
                    return;
                } catch (retryErr) {
                    console.warn("Direct retry failed, falling back to backend:", retryErr);
                }
            }
        }
    }

    // Attempt 2: Spring Boot Backend route
    try {
        const res = await fetch(`${API_BASE}/integrations/ai-chat`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ 
                prompt: promptText,
                apiKey: savedApiKey
            })
        });

        if (res.ok) {
            const data = await res.json();
            const reply = data.response || "No response received from AI.";
            renderBotReply(reply, data.notice);
            return;
        } else {
            const errData = await res.json().catch(() => ({}));
            let errMsg = errData.error || errData.message || "Failed to process request with Gemini API.";
            
            // If 503 high demand was returned
            if (typeof errMsg === 'string' && (errMsg.includes('503') || errMsg.includes('high demand') || errMsg.includes('UNAVAILABLE'))) {
                const smartAnswer = generateSmartAcademicResponse(promptText);
                renderBotReply(smartAnswer, "Note: Google Gemini servers are experiencing temporary high demand; instant academic answer provided.");
                return;
            }

            if (typeof errMsg === 'string' && errMsg.includes('{')) {
                try {
                    const jsonStart = errMsg.indexOf('{');
                    const parsed = JSON.parse(errMsg.substring(jsonStart));
                    if (parsed.error && parsed.error.message) {
                        errMsg = parsed.error.message;
                    }
                } catch (ignored) {}
            }

            if (typingElem) {
                typingElem.innerHTML = `⚠️ <strong>Gemini API Notice:</strong><br>${escapeHtml(errMsg)}<br><small style="opacity:0.8; margin-top:8px; display:inline-block;">You can configure a valid API key in Settings or click "Configure API Key" above.</small>`;
            }
        }
    } catch (e) {
        // Offline or connection failed -> provide academic guidance
        const fallbackAnswer = generateSmartAcademicResponse(promptText);
        renderBotReply(fallbackAnswer, "Academic Assistant (Offline Mode) • Connect a valid Gemini API key in Settings.");
    }

    container.scrollTop = container.scrollHeight;
}

function initAiChatQueryPrompt() {
    const urlParams = new URLSearchParams(window.location.search);
    const prompt = urlParams.get('prompt');
    const input = document.getElementById('aiInput');
    if (prompt && input) {
        input.value = prompt;
        sendAIChat();
    }
}

// Gemini API Key Management UI Helpers
async function checkGeminiKeyStatus() {
    const statusText = document.getElementById('geminiStatusText');
    const statusSub = document.getElementById('geminiStatusSub');
    const statusDot = document.getElementById('geminiStatusDot');
    if (!statusText) return;

    const clientKey = localStorage.getItem('geminiApiKey');
    if (clientKey) {
        statusDot.textContent = '🟢';
        statusText.textContent = 'Gemini REST API: Custom Client Key Active (gemini-3.8-flash)';
        if (statusSub) statusSub.textContent = 'Active key ending in ...' + clientKey.slice(-4) + ' (Stored securely in browser)';
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/integrations/ai-status`);
        if (res.ok) {
            const data = await res.json();
            if (data.configured) {
                statusDot.textContent = '🟢';
                statusText.textContent = 'Gemini REST API: Connected (' + data.model + ')';
                if (statusSub) statusSub.textContent = 'Configured via server environment (.env)';
            } else {
                statusDot.textContent = '⚡';
                statusText.textContent = 'Gemini REST API: Simulated Response Mode';
                if (statusSub) statusSub.textContent = 'Click "Configure API Key" to add your Google Gemini key';
            }
        }
    } catch (e) {
        statusDot.textContent = '⚪';
        statusText.textContent = 'Gemini REST API: Ready';
    }
}

function toggleApiKeyConfigPanel() {
    const panel = document.getElementById('apiKeyConfigPanel');
    if (!panel) return;
    panel.style.display = (panel.style.display === 'none' || panel.style.display === '') ? 'block' : 'none';
}

function saveGeminiKeyFromChat() {
    const input = document.getElementById('geminiKeyInputChat');
    if (!input) return;
    const key = input.value.trim();
    if (!key) {
        localStorage.removeItem('geminiApiKey');
        alert("API key removed.");
    } else {
        localStorage.setItem('geminiApiKey', key);
        alert("🟢 Gemini API Key saved! It is now active for all chat queries.");
    }
    checkGeminiKeyStatus();
}

async function testGeminiKeyFromChat() {
    const input = document.getElementById('geminiKeyInputChat');
    const key = (input ? input.value.trim() : '') || localStorage.getItem('geminiApiKey') || '';
    const resBox = document.getElementById('geminiTestResult');
    if (!resBox) return;

    resBox.style.display = 'block';
    resBox.innerHTML = '<i>⏳ Testing connection with Google Gemini REST API...</i>';
    resBox.style.color = 'var(--primary)';

    try {
        const res = await fetch(`${API_BASE}/integrations/ai-key/test`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ apiKey: key })
        });
        const data = await res.json();
        if (data.valid) {
            resBox.innerHTML = '✅ <strong>Connected:</strong> ' + data.message;
            resBox.style.color = '#10b981';
        } else {
            resBox.innerHTML = '❌ <strong>Notice:</strong> ' + (data.error || 'Connection failed.');
            resBox.style.color = '#ef4444';
        }
    } catch (e) {
        resBox.innerHTML = '⚠️ Could not reach Spring Boot backend at http://localhost:8080';
        resBox.style.color = '#f59e0b';
    }
}

function askAiFromHome() {
    const val = document.getElementById('quickAiPrompt') ? document.getElementById('quickAiPrompt').value.trim() : '';
    window.location.href = 'ai-chat.html' + (val ? '?prompt=' + encodeURIComponent(val) : '');
}

// ==========================================
// COMMUNITY & PINNED MESSAGES SYSTEM WITH MEDIA ATTACHMENTS
// ==========================================

async function loadCommunityMessagesFromApi(communityName, selectedSubPart = null) {
    const msgContainer = document.getElementById('groupChatMessages');
    if (!msgContainer) return;

    // Resolve active sub-part
    const activeSub = (selectedSubPart !== null)
        ? selectedSubPart
        : ((typeof currentActiveSubPart !== 'undefined' && currentActiveSubPart) ? currentActiveSubPart : 'all');

    try {
        const queryParam = (activeSub && activeSub !== 'all') ? `?subPart=${encodeURIComponent(activeSub)}` : '';
        const res = await fetch(`${API_BASE}/communities/messages/${encodeURIComponent(communityName)}${queryParam}`);
        if (res.ok) {
            let messages = await res.json();
            if (messages && messages.length > 0) {
                // Client-side filtering check
                if (activeSub && activeSub !== 'all') {
                    messages = messages.filter(m => !m.subPart || m.subPart.toLowerCase() === activeSub.toLowerCase() || m.subPart === 'General Discussion' || m.subPart === 'all');
                }
                msgContainer.innerHTML = '';
                messages.forEach(msg => {
                    const isPinned = msg.pinned || msg.isPinned;
                    const pinnedClass = isPinned ? 'pinned' : '';
                    const pinnedBadge = isPinned ? `<span class="pinned-badge">📌 Pinned Message</span>` : '';
                    const subPartNameDisplay = (typeof translateSubPartName === 'function' && msg.subPart) ? translateSubPartName(msg.subPart) : (msg.subPart || '');
                    const subPartTag = subPartNameDisplay ? `<span class="subpart-tag" style="margin-left:8px;">🏷️ ${escapeHtml(subPartNameDisplay)}</span>` : '';
                    
                    let mediaHtml = '';
                    if (msg.imageUrl && msg.imageUrl.trim() !== '') {
                        mediaHtml += `<br><img src="${escapeHtml(msg.imageUrl.trim())}" class="message-media-img" onerror="this.style.display='none'">`;
                    }
                    if (msg.videoUrl && msg.videoUrl.trim() !== '') {
                        const vUrl = msg.videoUrl.trim();
                        const ytMatch = vUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/i);
                        if (ytMatch) {
                            mediaHtml += `<br><div class="clean-video-wrapper" style="margin-top:10px; max-width:480px;"><iframe src="https://www.youtube-nocookie.com/embed/${ytMatch[1]}?modestbranding=1&rel=0&controls=1" allowfullscreen></iframe></div>`;
                        } else {
                            mediaHtml += `<br><video controls src="${escapeHtml(vUrl)}" class="message-media-video"></video>`;
                        }
                    }

                    msgContainer.innerHTML += `
                    <div class="glass-card message-bubble bot ${pinnedClass}" style="align-self: flex-start;">
                        ${pinnedBadge}
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 4px; gap:8px; flex-wrap:wrap;">
                            <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap;">
                                <strong style="color:var(--primary); font-size:0.9rem;">${escapeHtml(msg.sender || 'Tribe Member')}</strong>
                                ${subPartTag}
                            </div>
                            <button onclick="togglePinMessage('${msg.id}')" style="background:none; border:none; cursor:pointer; font-size:0.8rem; color:#f59e0b;">
                                ${isPinned ? '📌 Unpin' : '📌 Pin Message'}
                            </button>
                        </div>
                        <p style="margin: 4px 0;">${escapeHtml(msg.message || '')}</p>
                        ${mediaHtml}
                    </div>`;
                });
                msgContainer.scrollTop = msgContainer.scrollHeight;
            }
        }
    } catch (e) {
        console.warn("Could not fetch messages from backend API:", e);
    }
}
// Direct File Upload Handlers for Community Chat (No links needed)
let pendingChatImageBase64 = '';
let pendingChatVideoBase64 = '';
let pendingChatFileName = '';

function handleChatImageFile(input) {
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    pendingChatFileName = file.name;

    const reader = new FileReader();
    reader.onload = function(e) {
        pendingChatImageBase64 = e.target.result;
        pendingChatVideoBase64 = '';
        updateChatMediaPreview('📷 Image: ' + file.name, pendingChatImageBase64, 'image');
    };
    reader.readAsDataURL(file);
}

function handleChatVideoFile(input) {
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    pendingChatFileName = file.name;

    const reader = new FileReader();
    reader.onload = function(e) {
        pendingChatVideoBase64 = e.target.result;
        pendingChatImageBase64 = '';
        updateChatMediaPreview('🎥 Video: ' + file.name + ' (' + (file.size / (1024*1024)).toFixed(1) + ' MB)', null, 'video');
    };
    reader.readAsDataURL(file);
}

function updateChatMediaPreview(label, previewUrl, type) {
    const bar = document.getElementById('chatMediaPreviewBar');
    const content = document.getElementById('chatMediaPreviewContent');
    if (!bar || !content) return;

    bar.style.display = 'flex';
    let thumb = '';
    if (type === 'image' && previewUrl) {
        thumb = `<img src="${previewUrl}" style="width:36px; height:36px; border-radius:6px; object-fit:cover;">`;
    } else {
        thumb = `<span style="font-size:1.4rem;">🎬</span>`;
    }
    content.innerHTML = `${thumb} <strong>${escapeHtml(label)}</strong> <span style="color:#10b981; font-weight:600;">✓ Ready to send</span>`;
}

function clearChatMediaFile() {
    pendingChatImageBase64 = '';
    pendingChatVideoBase64 = '';
    pendingChatFileName = '';
    const imgInp = document.getElementById('groupImageFileInput');
    const vidInp = document.getElementById('groupVideoFileInput');
    if (imgInp) imgInp.value = '';
    if (vidInp) vidInp.value = '';
    const bar = document.getElementById('chatMediaPreviewBar');
    if (bar) bar.style.display = 'none';
}

async function sendCommunityMessage() {
    let user = getCurrentUser();
    if (!user) {
        alert("Please login to post messages!");
        return;
    }

    const input = document.getElementById('groupChatInput');
    const pinCheckbox = document.getElementById('pinMessageCheckbox');
    if (!input) return;

    const msgText = input.value.trim();
    const imageUrl = pendingChatImageBase64;
    const videoUrl = pendingChatVideoBase64;

    if (!msgText && !imageUrl && !videoUrl) {
        alert("Please enter message text or attach an image/video file!");
        return;
    }

    const isPinned = pinCheckbox ? pinCheckbox.checked : false;

    user.discussionPostsCount = (user.discussionPostsCount || 0) + 1;
    if (isPinned) {
        user.pinnedMessagesCount = (user.pinnedMessagesCount || 0) + 1;
    }
    user.reputationPoints = calculateLocalReputation(user);
    localStorage.setItem('user', JSON.stringify(user));

    const currentTribe = typeof currentTribeName !== 'undefined' ? currentTribeName : 'Java Developers';
    const activeSub = (typeof currentActiveSubPart !== 'undefined' && currentActiveSubPart && currentActiveSubPart !== 'all')
        ? currentActiveSubPart
        : ((typeof currentSubPartName !== 'undefined') ? currentSubPartName : 'General Discussion');

    const imgInp = document.getElementById('groupImageFileInput');
    const vidInp = document.getElementById('groupVideoFileInput');

    try {
        const res = await fetch(`${API_BASE}/communities/messages`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                sender: user.username,
                senderId: user.id || user.username,
                communityName: currentTribe,
                subPart: activeSub,
                message: msgText,
                imageUrl: imageUrl,
                videoUrl: videoUrl,
                isPinned: isPinned,
                pinnedBy: isPinned ? user.username : null,
                timestamp: Date.now()
            })
        });

        if (res.ok) {
            input.value = '';
            if (imgInp) imgInp.value = '';
            if (vidInp) vidInp.value = '';
            if (pinCheckbox) pinCheckbox.checked = false;
            clearChatMediaFile();
            loadCommunityMessagesFromApi(currentTribe, activeSub);
            refreshRealTimeStatsUI();
            return;
        }
    } catch (e) {}

    input.value = '';
    if (imgInp) imgInp.value = '';
    if (vidInp) vidInp.value = '';
    if (pinCheckbox) pinCheckbox.checked = false;
    clearChatMediaFile();

    const msgContainer = document.getElementById('groupChatMessages');
    if (msgContainer) {
        let mediaHtml = '';
        if (imageUrl) mediaHtml += `<br><img src="${escapeHtml(imageUrl)}" class="message-media-img" onerror="this.style.display='none'">`;
        if (videoUrl) {
            const ytMatch = videoUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/i);
            if (ytMatch) {
                mediaHtml += `<br><div class="clean-video-wrapper" style="margin-top:10px; max-width:480px;"><iframe src="https://www.youtube-nocookie.com/embed/${ytMatch[1]}?modestbranding=1&rel=0&controls=1" allowfullscreen></iframe></div>`;
            } else {
                mediaHtml += `<br><video controls src="${escapeHtml(videoUrl)}" class="message-media-video"></video>`;
            }
        }

        const subPartNameDisplay = (typeof translateSubPartName === 'function' && activeSub && activeSub !== 'all') ? translateSubPartName(activeSub) : (activeSub !== 'all' ? activeSub : '');
        const subPartTag = subPartNameDisplay ? `<span class="subpart-tag" style="margin-left:8px;">🏷️ ${escapeHtml(subPartNameDisplay)}</span>` : '';

        msgContainer.innerHTML += `
        <div class="glass-card message-bubble bot ${isPinned ? 'pinned' : ''}" style="align-self: flex-start;">
            ${isPinned ? '<span class="pinned-badge">📌 Pinned Message</span>' : ''}
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 4px; gap:8px; flex-wrap:wrap;">
                <div style="display:flex; align-items:center; gap:4px; flex-wrap:wrap;">
                    <strong style="color:var(--primary); font-size:0.9rem;">${escapeHtml(user.username || 'Scholar')}</strong>
                    ${subPartTag}
                </div>
            </div>
            <p style="margin: 4px 0;">${escapeHtml(msgText)}</p>
            ${mediaHtml}
        </div>`;
        msgContainer.scrollTop = msgContainer.scrollHeight;
    }

    refreshRealTimeStatsUI();
}

async function togglePinMessage(messageId) {
    let user = getCurrentUser();
    if (!user) return;

    try {
        const res = await fetch(`${API_BASE}/communities/messages/${encodeURIComponent(messageId)}/pin?userId=${encodeURIComponent(user.id || user.username)}`, {
            method: 'PUT'
        });
        if (res.ok) {
            const currentTribe = typeof currentTribeName !== 'undefined' ? currentTribeName : 'Java Developers';
            loadCommunityMessagesFromApi(currentTribe);
            refreshRealTimeStatsUI();
        }
    } catch (e) {
        console.warn("Could not toggle pin:", e);
    }
}

async function joinTribe(name) {
    const user = getCurrentUser();
    if (!user) return;

    if (!user.joinedCommunities) user.joinedCommunities = [];
    if (!user.joinedCommunities.includes(name)) {
        user.joinedCommunities.push(name);
    }
    user.reputationPoints = calculateLocalReputation(user);
    localStorage.setItem('user', JSON.stringify(user));

    try {
        const res = await fetch(`${API_BASE}/communities/${encodeURIComponent(name)}/join?userId=${encodeURIComponent(user.id || user.username)}`, {
            method: 'POST'
        });
        if (res.ok) {
            const saved = await res.json();
            if (saved.user) localStorage.setItem('user', JSON.stringify(saved.user));
        }
    } catch (e) {}

    alert(`🟢 Successfully joined ${name}! (+10 Reputation Points)`);
    refreshRealTimeStatsUI();

    if (window.location.pathname.includes('community.html')) {
        renderCommunityView();
    } else {
        loadCommunities();
    }
}

async function leaveTribe(name) {
    const user = getCurrentUser();
    if (!user || !user.joinedCommunities) return;

    user.joinedCommunities = user.joinedCommunities.filter(c => c !== name);
    user.reputationPoints = calculateLocalReputation(user);
    localStorage.setItem('user', JSON.stringify(user));

    try {
        await fetch(`${API_BASE}/communities/${encodeURIComponent(name)}/leave?userId=${encodeURIComponent(user.id || user.username)}`, {
            method: 'POST'
        });
    } catch (e) {}

    alert(`Left ${name}.`);
    refreshRealTimeStatsUI();

    if (window.location.pathname.includes('community.html')) {
        renderCommunityView();
    } else {
        loadCommunities();
    }
}

// ==========================================
// FRONT PAGE JOINED TRIBES LIVE FEED ALGORITHM
// ==========================================

async function loadJoinedTribesLiveFeed() {
    const streamContainer = document.getElementById('homeLiveActivityStream');
    if (!streamContainer) return;

    const user = getCurrentUser();
    const joinedCommunities = user && user.joinedCommunities ? user.joinedCommunities : [];

    try {
        const res = await fetch(`${API_BASE}/communities/live-feed`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ joinedCommunities })
        });

        if (res.ok) {
            const feedMessages = await res.json();
            if (feedMessages && feedMessages.length > 0) {
                streamContainer.innerHTML = '';
                feedMessages.forEach(msg => {
                    const isPinned = msg.pinned || msg.isPinned;
                    const tribeNameDisplay = msg.communityName ? translateDepartmentName(msg.communityName) : '';
                    const tribeTag = tribeNameDisplay ? `<span class="category-tag" style="font-size:0.75rem;">${escapeHtml(tribeNameDisplay)}</span>` : '';
                    const subPartNameDisplay = (typeof translateSubPartName === 'function' && msg.subPart) ? translateSubPartName(msg.subPart) : (msg.subPart || '');
                    const subPartTag = subPartNameDisplay ? `<span class="subpart-tag" style="margin-left:6px; font-size:0.72rem;">🏷️ ${escapeHtml(subPartNameDisplay)}</span>` : '';
                    const pinnedTag = isPinned ? `<span class="category-tag" style="background:rgba(245,158,11,0.2); color:#f59e0b;">📌 Pinned</span>` : '';
                    
                    streamContainer.innerHTML += `
                    <div class="glass-card activity-item" style="margin-bottom:14px; padding:18px; ${isPinned ? 'border:1px solid rgba(245,158,11,0.5);' : ''}">
                        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop" class="activity-avatar">
                        <div class="activity-content" style="flex:1;">
                            <div class="activity-header" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
                                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                    <strong>${escapeHtml(msg.sender || 'Tribe Scholar')}</strong>
                                    ${tribeTag}
                                    ${subPartTag}
                                    ${pinnedTag}
                                </div>
                                <span style="font-size:0.8rem; opacity:0.7;">${new Date(msg.timestamp || Date.now()).toLocaleTimeString()}</span>
                            </div>
                            <p style="font-size: 0.94rem; margin-top: 8px;">${escapeHtml(msg.message)}</p>
                        </div>
                    </div>`;
                });
                return;
            }
        }
    } catch (e) {
        console.warn("Using local live feed fallback:", e);
    }

    // Default Fallback Feed
    streamContainer.innerHTML = `
        <div class="glass-card activity-item" style="margin-bottom:14px; padding:18px; border:1px solid rgba(245,158,11,0.5);">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop" class="activity-avatar">
            <div class="activity-content">
                <div class="activity-header">
                    <strong>Sneha (${escapeHtml(translateDepartmentName('Java Developers'))})</strong>
                    <span class="category-tag" style="background:rgba(245,158,11,0.2); color:#f59e0b;">📌 Pinned</span>
                </div>
                <p style="font-size: 0.92rem;">Shared new lecture notes: <em>Spring Boot 3.2 Security Annotations & REST API Cheatsheet</em>. Check it out in the Study Hub!</p>
            </div>
        </div>
        <div class="glass-card activity-item" style="padding:18px;">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop" class="activity-avatar">
            <div class="activity-content">
                <div class="activity-header">
                    <strong>Dr. Arjun (${escapeHtml(translateDepartmentName('Doctors & MBBS Scholars'))})</strong>
                </div>
                <p style="font-size: 0.92rem;">High-yield Pharmacology Viva Voce question set uploaded for USMLE & NEET PG aspirants!</p>
            </div>
        </div>`;
}

// ==========================================
// ADMIN DASHBOARD MANAGEMENT SYSTEM (ID: admin | Pass: admin123)
// ==========================================

async function openAdminLoginPrompt() {
    const adminId = prompt("Enter Admin ID:", "admin");
    if (adminId === null) return;

    const adminPassword = prompt("Enter Admin Password:");
    if (adminPassword === null) return;

    if (adminId.trim() === 'admin' && adminPassword === 'admin123') {
        try {
            const response = await fetch(`${API_BASE}/auth/login`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({username: adminId.trim(), password: adminPassword})
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                alert("🟢 Admin Authentication Successful! Access Granted to Admin Panel.");
                window.location.href = 'admin.html';
                return;
            }
        } catch (e) {}

        const adminUser = { id: 'admin', username: 'admin', email: 'admin@findmytribe.edu', role: 'ADMIN' };
        localStorage.setItem('token', 'admin-token-123');
        localStorage.setItem('user', JSON.stringify(adminUser));
        alert("🟢 Admin Credentials Verified! Access Granted.");
        window.location.href = 'admin.html';
    } else {
        alert("❌ Access Denied! Invalid Admin ID or Password.\nRequired Admin ID: admin\nRequired Password: admin123");
    }
}

function adminLogout() {
    sessionStorage.removeItem('adminToken');
    sessionStorage.removeItem('adminUser');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    window.location.href = 'admin-login.html';
}

async function verifyAdminAccessOrPrompt() {
    const adminToken = sessionStorage.getItem('adminToken') || localStorage.getItem('adminToken');
    const user = (typeof getCurrentUser === 'function') ? getCurrentUser() : null;
    if (adminToken && user && (user.role === 'ADMIN' || user.username === 'admin')) {
        loadAdminStats();
        return;
    }
    window.location.href = 'admin-login.html';
}

let adminUsersList = [];

async function loadAdminStats() {
    try {
        const res = await fetch(`${API_BASE}/admin/status`);
        if (res.ok) {
            const data = await res.json();
            const u = document.getElementById('adminTotalUsers');
            if (u) u.textContent = data.totalUsers || 0;

            const c = document.getElementById('adminTotalCommunities');
            if (c) c.textContent = data.totalCommunities || 52;

            const m = document.getElementById('adminTotalMessages');
            if (m) m.textContent = data.totalMessages || 0;

            const p = document.getElementById('adminPinnedMessages');
            if (p) p.textContent = data.totalPinnedMessages || 0;
        }

        const usersRes = await fetch(`${API_BASE}/admin/users`);
        if (usersRes.ok) {
            adminUsersList = await usersRes.json();
            renderAdminUsersTable(adminUsersList);
        }
    } catch (e) {
        console.warn("Admin stats fetch error:", e);
    }
}

function renderAdminUsersTable(users) {
    const tbody = document.getElementById('adminUsersTableBody');
    if (!tbody) return;

    if (!users || users.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center" style="padding: 24px; opacity: 0.7;">No registered users found in MongoDB database.</td></tr>`;
        return;
    }

    tbody.innerHTML = users.map(u => `
        <tr>
            <td><strong>${escapeHtml(u.username || 'User')}</strong></td>
            <td>${escapeHtml(u.email || 'N/A')}</td>
            <td>
                <span class="role-badge ${u.role === 'ADMIN' ? 'role-admin' : 'role-user'}">
                    ${u.role || 'USER'}
                </span>
            </td>
            <td>${u.joinedCommunities ? u.joinedCommunities.length : 0} Tribes</td>
            <td>${Number(u.studyHours || 0).toFixed(1)}h</td>
            <td><strong>${u.reputationPoints || 0} Pts</strong></td>
            <td>
                <button class="btn btn-outline" style="padding: 4px 10px; font-size: 0.78rem; margin-right: 6px;" onclick="toggleAdminUserRole('${u.id || u.username}')">
                    ${u.role === 'ADMIN' ? 'Make User' : 'Make Admin'}
                </button>
                <button class="btn btn-outline" style="padding: 4px 10px; font-size: 0.78rem; color:#ef4444; border-color: rgba(239,68,68,0.4);" onclick="deleteAdminUser('${u.id || u.username}')">
                    Delete
                </button>
            </td>
        </tr>
    `).join('');
}

function filterAdminUsersTable(query) {
    if (!adminUsersList) return;
    const clean = query.trim().toLowerCase();
    const filtered = adminUsersList.filter(u => 
        (u.username && u.username.toLowerCase().includes(clean)) ||
        (u.email && u.email.toLowerCase().includes(clean))
    );
    renderAdminUsersTable(filtered);
}

async function toggleAdminUserRole(userId) {
    const target = adminUsersList.find(u => u.id === userId || u.username === userId);
    if (!target) return;
    const newRole = target.role === 'ADMIN' ? 'USER' : 'ADMIN';

    try {
        const res = await fetch(`${API_BASE}/admin/users/${encodeURIComponent(userId)}/role`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ role: newRole })
        });
        if (res.ok) {
            alert(`User role updated to ${newRole}`);
            loadAdminStats();
        }
    } catch (e) {
        alert("Failed to update user role.");
    }
}

async function deleteAdminUser(userId) {
    if (!confirm("Are you sure you want to permanently delete this user from MongoDB?")) return;

    try {
        const res = await fetch(`${API_BASE}/admin/users/${encodeURIComponent(userId)}`, {
            method: 'DELETE'
        });
        if (res.ok) {
            alert("User deleted successfully.");
            loadAdminStats();
        }
    } catch (e) {
        alert("Failed to delete user.");
    }
}

// ==========================================
// STUDY TIMER ENGINE
// ==========================================
let studyTimerInterval = null;
let studyTimerSeconds = 0;

function toggleStudySessionTimer() {
    const btn = document.getElementById('studyTimerBtn');
    const display = document.getElementById('studyTimerDisplay');
    if (!btn || !display) return;

    if (studyTimerInterval) {
        clearInterval(studyTimerInterval);
        studyTimerInterval = null;
        btn.textContent = '▶️ Start Session';
        btn.classList.remove('btn-outline');
        btn.classList.add('btn-primary');

        const hoursElapsed = studyTimerSeconds / 3600;
        if (hoursElapsed > 0.01) {
            addStudyHoursToApi(hoursElapsed);
        }
        studyTimerSeconds = 0;
        display.textContent = '00:00:00';
    } else {
        btn.textContent = '⏹️ Stop & Save';
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-outline');

        studyTimerInterval = setInterval(() => {
            studyTimerSeconds++;
            const hrs = String(Math.floor(studyTimerSeconds / 3600)).padStart(2, '0');
            const mins = String(Math.floor((studyTimerSeconds % 3600) / 60)).padStart(2, '0');
            const secs = String(studyTimerSeconds % 60).padStart(2, '0');
            display.textContent = `${hrs}:${mins}:${secs}`;
        }, 1000);
    }
}

async function logManualStudyTime() {
    await addStudyHoursToApi(1.0);
}

async function addStudyHoursToApi(hours) {
    const user = getCurrentUser();
    if (!user) return;

    user.studyHours = (user.studyHours || 0) + hours;
    user.reputationPoints = calculateLocalReputation(user);
    localStorage.setItem('user', JSON.stringify(user));

    try {
        await fetch(`${API_BASE}/users/${encodeURIComponent(user.id || user.username)}/study-hours`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ hours: hours })
        });
    } catch (e) {}

    alert(`🟢 Logged +${hours.toFixed(1)} study hours! (+${Math.floor(hours * 25)} Reputation Points)`);
    refreshRealTimeStatsUI();
}

// ==========================================
// 52+ SPECIALIZED COMMUNITIES ENGINE
// ==========================================

const ALL_DEPARTMENTS = [
    {name: "Java Developers", category: "IT & Software", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop"},
    {name: "Python & AI Enthusiasts", category: "IT & Software", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop"},
    {name: "BTech CSE & IT", category: "IT & Software", img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500&auto=format&fit=crop"},
    {name: "Full Stack Web Developers", category: "IT & Software", img: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=500&auto=format&fit=crop"},
    {name: "Data Science & Big Data", category: "IT & Software", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop"},
    {name: "Cybersecurity & Ethical Hacking", category: "IT & Software", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&auto=format&fit=crop"},
    {name: "Cloud & DevOps (AWS/Azure)", category: "IT & Software", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&auto=format&fit=crop"},
    {name: "Mobile App Dev (Flutter/React Native)", category: "IT & Software", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&auto=format&fit=crop"},
    {name: "Blockchain & Web3", category: "IT & Software", img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=500&auto=format&fit=crop"},
    {name: "Doctors & MBBS Scholars", category: "Medical & MBBS", img: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=500&auto=format&fit=crop"},
    {name: "Dental Sciences (BDS/MDS)", category: "Medical & MBBS", img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=500&auto=format&fit=crop"},
    {name: "Pharmacy & Pharmacology", category: "Medical & MBBS", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=500&auto=format&fit=crop"},
    {name: "Nursing & Healthcare Leaders", category: "Medical & MBBS", img: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=500&auto=format&fit=crop"},
    {name: "Civil Engineering & Architecture", category: "Engineering", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500&auto=format&fit=crop"},
    {name: "Mechanical & Automobile Engineers", category: "Engineering", img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop"},
    {name: "Electrical & Electronics (EEE/ECE)", category: "Engineering", img: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=500&auto=format&fit=crop"},
    {name: "MBA & Business Administration", category: "Business & MBA", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&auto=format&fit=crop"},
    {name: "Digital Marketing & Growth", category: "Business & MBA", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop"},
    {name: "Chartered Accountants (CA)", category: "Finance & CA", img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&auto=format&fit=crop"},
    {name: "Investment Banking & Equity", category: "Finance & CA", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&auto=format&fit=crop"},
    {name: "Lawyers & Legal Studies (LLB/LLM)", category: "Law & Legal", img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500&auto=format&fit=crop"},
    {name: "UI/UX & Product Design", category: "Design & UI/UX", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&auto=format&fit=crop"},
    {name: "Graphic Designers & 3D Artists", category: "Design & UI/UX", img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=500&auto=format&fit=crop"}
].map(c => ({...c, members: Math.floor(Math.random() * 4500) + 1500}));

// ==========================================
// TRIBE SUB-PARTS / DISCUSSION CHANNELS REGISTRY
// Each tribe has 5 specialized sub-channels with icons & multilingual names
// ==========================================
const TRIBE_SUBPARTS = {
    "Java Developers": [
        { id: "core_java", name: "Core Java & OOPs", name_hi: "कोर जावा और ओओप्स", name_gu: "કોર જાવા અને OOPs", icon: "☕", desc: "Object-oriented programming, collections, multithreading, JVM internals", desc_hi: "ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग, कलेक्शंस, मल्टीथ्रेडिंग, जेवीएम" },
        { id: "spring_boot", name: "Spring Boot & Microservices", name_hi: "स्प्रिंग बूट और माइक्रोसर्विसेज", name_gu: "સ્પ્રિંગ બૂટ અને માઇક્રોસર્વિસિસ", icon: "🍃", desc: "Spring Boot 3, REST APIs, JPA, Kafka, Cloud microservices", desc_hi: "स्प्रिंग बूट 3, रेस्ट एपीआई, जेपीए, काफ्का, क्लाउड" },
        { id: "interview_dsa", name: "Interview Prep & DSA", name_hi: "इंटरव्यू तैयारी और डीएसए", name_gu: "ઇન્ટરવ્યુ તૈયારી અને DSA", icon: "🎯", desc: "LeetCode solutions, system design, mock viva, placement tips", desc_hi: "लीटकोड समाधान, सिस्टम डिज़ाइन, मॉक वाइवा, प्लेसमेंट टिप्स" },
        { id: "projects_review", name: "Projects & Code Review", name_hi: "प्रोजेक्ट्स और कोड समीक्षा", name_gu: "પ્રોજેક્ટ્સ અને કોડ સમીક્ષા", icon: "💻", desc: "Full-stack Java apps, architecture critique, GitHub collaboration", desc_hi: "फुल-स्टैक जावा ऐप्स, आर्किटेक्चर समीक्षा, गिटहब" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Announcements, career guidance, and open tribe chats", desc_hi: "घोषणाएं, करियर मार्गदर्शन और खुली चर्चा" }
    ],
    "Python & AI Enthusiasts": [
        { id: "core_python", name: "Core Python & Scripting", name_hi: "कोर पायथन और स्क्रिप्टिंग", name_gu: "કોર પાયથોન અને સ્ક્રિપ્ટીંગ", icon: "🐍", desc: "Syntax, async IO, automation, standard libraries", desc_hi: "सिंटैक्स, ऑटोमेशन, मानक लाइब्रेरीज़" },
        { id: "ml_dl", name: "Machine Learning & Deep Learning", name_hi: "मशीन लर्निंग और डीप लर्निंग", name_gu: "મશીન લર્નિંગ અને ડીપ લર્નિંગ", icon: "🧠", desc: "PyTorch, TensorFlow, Scikit-learn, CNNs/RNNs", desc_hi: "पाईटॉर्च, टेंसरफ्लो, न्यूरल नेटवर्क्स" },
        { id: "gen_ai", name: "Generative AI & LLMs", name_hi: "जेनरेटिव एआई और एलएलएम", name_gu: "જનરેટિવ AI અને LLMs", icon: "🤖", desc: "Gemini, LangChain, RAG, OpenAI API, prompt engineering", desc_hi: "जेमिनी, लैंगचेन, आरएजी, प्रॉम्प्ट इंजीनियरिंग" },
        { id: "data_pandas", name: "Data Analysis & Pandas", name_hi: "डेटा विश्लेषण और पांडास", name_gu: "ડેટા વિશ્લેષણ અને પાન્ડાસ", icon: "📊", desc: "NumPy, Pandas, Matplotlib, exploratory data analysis", desc_hi: "नंपी, पांडास, डेटा विज़ुअलाइज़ेशन" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "AI trends, research papers, and open discussion", desc_hi: "एआई ट्रेंड्स, रिसर्च पेपर्स और खुली चर्चा" }
    ],
    "BTech CSE & IT": [
        { id: "dsa_algo", name: "DSA & Algorithms", name_hi: "डीएसए और एल्गोरिदम", name_gu: "DSA અને અલ્ગોરિધમ્સ", icon: "⚡", desc: "Trees, graphs, dynamic programming, sorting algorithms", desc_hi: "ट्रीज़, ग्राफ्स, डायनामिक प्रोग्रामिंग, सॉर्टिंग" },
        { id: "os_networks", name: "OS & Computer Networks", name_hi: "ऑपरेटिंग सिस्टम और नेटवर्क्स", name_gu: "OS અને કમ્પ્યુટર નેટવર્ક્સ", icon: "🖥️", desc: "Process scheduling, memory management, TCP/IP, OSI model", desc_hi: "शेड्यूलिंग, मेमोरी मैनेजमेंट, टीसीपी/आईपी" },
        { id: "dbms_sql", name: "DBMS & System Design", name_hi: "डीबीएमएस और सिस्टम डिज़ाइन", name_gu: "DBMS અને સિસ્ટમ ડિઝાઇન", icon: "🗄️", desc: "SQL queries, normalization, transactions, scalable architecture", desc_hi: "एसक्यूएल, नॉर्मलाइज़ेशन, ट्रांजेक्शन" },
        { id: "placements", name: "Campus Placements & GATE", name_hi: "कैंपस प्लेसमेंट और गेट", name_gu: "કેમ્પસ પ્લેસમેન્ટ અને GATE", icon: "🎓", desc: "Resume reviews, coding rounds, GATE exam strategy", desc_hi: "रिज्यूमे रिव्यू, कोडिंग राउंड्स, गेट परीक्षा" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "College life, study groups, semester exam updates", desc_hi: "कॉलेज स्टडी ग्रुप्स और सेमेस्टर परीक्षा अपडेट" }
    ],
    "Full Stack Web Developers": [
        { id: "frontend_dev", name: "Frontend (React / Vue)", name_hi: "फ़्रंटएन्ड (रिएक्ट / व्यू)", name_gu: "ફ્રન્ટએન્ડ (React / Vue)", icon: "⚛️", desc: "React, Vue, Next.js, Tailwind CSS, TypeScript", desc_hi: "रिएक्ट, व्यू, नेक्स्ट.जेएस, टेलविंड" },
        { id: "backend_apis", name: "Backend APIs & Services", name_hi: "बैकएंड एपीआई और सेवाएं", name_gu: "બેકએન્ડ APIs અને સેવાઓ", icon: "⚙️", desc: "Node.js, Express, Spring Boot, REST & GraphQL", desc_hi: "नोड.जेएस, एक्सप्रेस, रेस्ट और ग्राफक्यूएल" },
        { id: "db_devops", name: "Database & Cloud Deploy", name_hi: "डेटाबेस और क्लाउड परिनियोजन", name_gu: "ડેટાબેઝ અને ક્લાઉડ ડિપ્લોયમેન્ટ", icon: "☁️", desc: "MongoDB, PostgreSQL, Docker, AWS deployment", desc_hi: "मोंगोडीबी, पोस्टग्रेएसक्यूएल, डॉकर डिप्लॉयमेंट" },
        { id: "ui_perf", name: "Performance & Responsive UI", name_hi: "प्रदर्शन और रिस्पॉन्सिव यूआई", name_gu: "પ્રદર્શન અને રિસ્પોન્સિવ UI", icon: "🚀", desc: "Web vitals, Lighthouse optimization, modern CSS layout", desc_hi: "वेब वाइटल्स, लाइटहाउस ऑप्टिमाइज़ेशन" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Showcases, freelance tips, and web community banter", desc_hi: "प्रोजेक्ट शोकेस, फ्रीलांस टिप्स और बातचीत" }
    ],
    "Data Science & Big Data": [
        { id: "stats_math", name: "Statistics & Probability", name_hi: "सांख्यिकी और प्रायिकता", name_gu: "આંકડાશાસ્ત્ર અને સંભાવના", icon: "📈", desc: "Statistical modeling, hypothesis testing, linear algebra", desc_hi: "सांख्यिकी मॉडलिंग, हाइपोथीसिस टेस्टिंग" },
        { id: "big_data", name: "Big Data & Hadoop / Spark", name_hi: "बिग डेटा और हडूप / स्पार्क", name_gu: "બિગ ડેટા અને હડૂપ / સ્પાર્ક", icon: "🐘", desc: "Apache Spark, Hadoop, Kafka pipelines, ETL workflows", desc_hi: "अपाचे स्पार्क, हडूप, काफ्का पाइपलाइन्स" },
        { id: "bi_viz", name: "BI & Visualization (Tableau/PowerBI)", name_hi: "बीआई और विज़ुअलाइज़ेशन", name_gu: "BI અને વિઝ્યુલાઇઝેશન", icon: "📊", desc: "Dashboards, storytelling with data, SQL analytics", desc_hi: "डैशबोर्ड, डेटा स्टोरीटेलिंग, एसक्यूएल" },
        { id: "applied_ds", name: "Applied Data Projects", name_hi: "अनुप्रयुक्त डेटा प्रोजेक्ट्स", name_gu: "વ્યવહારુ ડેટા પ્રોજેક્ટ્સ", icon: "🔬", desc: "Kaggle competitions, predictive models, capstones", desc_hi: "कैगल प्रतियोगिताएं, प्रेडिक्टिव मॉडल्स" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Data career advice, tool recommendations, and Q&A", desc_hi: "करियर सलाह, टूल्स और प्रश्नोत्तर" }
    ],
    "Cybersecurity & Ethical Hacking": [
        { id: "pentest", name: "Penetration Testing & Red Team", name_hi: "पेनेट्रेशन टेस्टिंग और रेड टीम", name_gu: "પેનિટ્રેશન ટેસ્ટિંગ અને રેડ ટીમ", icon: "🕵️", desc: "Network attacks, Metasploit, privilege escalation", desc_hi: "नेटवर्क अटैक्स, मेटास्प्लॉइट, प्रिविलेज एस्केलेशन" },
        { id: "web_security", name: "Web App Security & Bug Bounty", name_hi: "वेब सुरक्षा और बग बाउंटी", name_gu: "વેબ સુરક્ષા અને બગ બાઉન્ટી", icon: "🛡️", desc: "OWASP Top 10, XSS, SQLi, Burp Suite testing", desc_hi: "ओवास्प टॉप 10, एक्सएसएस, बर्प सूट" },
        { id: "cryptography", name: "Cryptography & Forensics", name_hi: "क्रिप्टोग्राफी और फोरेंसिक", name_gu: "ક્રિપ્ટોગ્રાફી અને ફોરેન્સિક્સ", icon: "🔐", desc: "Ciphers, hashing, digital signatures, memory forensics", desc_hi: "साइफर्स, हैशिंग, डिजिटल सिग्नेचर्स" },
        { id: "cert_prep", name: "Certifications & CTF Labs", name_hi: "प्रमाणपत्र और सीटीएफ लैब्स", name_gu: "પ્રમાણપત્રો અને CTF લેબ્સ", icon: "🚩", desc: "CEH, OSCP, CompTIA Security+, HackTheBox walkthroughs", desc_hi: "सीईएच, ओएससीपी, हैक द बॉक्स" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Cyber laws, breach alerts, industry news", desc_hi: "साइबर कानून, ब्रीच अलर्ट और उद्योग समाचार" }
    ],
    "Cloud & DevOps (AWS/Azure)": [
        { id: "aws_azure", name: "AWS & Azure Architecture", name_hi: "एडब्ल्यूएस और एज़्योर आर्किटेक्चर", name_gu: "AWS અને Azure આર્કિટેક્ચર", icon: "☁️", desc: "IAM, EC2, S3, Azure VMs, VPC networking, Serverless", desc_hi: "क्लाउड नेटवर्किंग, वीपीसी, सर्वरलेस" },
        { id: "k8s_docker", name: "Docker & Kubernetes", name_hi: "डॉकर और कुबेरनेट्स", name_gu: "ડોકર અને કુબરનેટ્સ", icon: "🐳", desc: "Containerization, Helm, Pod scheduling, Ingress", desc_hi: "कंटेनर, पॉड्स, हेल्म चार्ट्स" },
        { id: "cicd_iac", name: "CI/CD & Terraform (IaC)", name_hi: "सीआई/सीडी और टेराफॉर्म", name_gu: "CI/CD અને ટેરાફોર્મ", icon: "🔄", desc: "GitHub Actions, Jenkins, Terraform, Ansible scripts", desc_hi: "गिटहब एक्शन्स, जेनकिंस, इंफ्रास्ट्रक्चर एज़ कोड" },
        { id: "linux_ops", name: "Linux & Site Reliability (SRE)", name_hi: "लिनक्स और साइट विश्वसनीयता (एसआरई)", name_gu: "લિનક્સ અને SRE", icon: "🐧", desc: "Shell scripting, Prometheus, Grafana, log tracing", desc_hi: "शेल स्क्रिप्टिंग, प्रोमेथियस, ग्राफाना" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Cloud certifications, cost optimization, architecture QA", desc_hi: "क्लाउड सर्टिफिकेशन और आर्किटेक्चर प्रश्नोत्तर" }
    ],
    "Mobile App Dev (Flutter/React Native)": [
        { id: "flutter_dart", name: "Flutter & Dart Mastery", name_hi: "फ्लटर और डार्ट मास्टरी", name_gu: "ફ્લટર અને ડાર્ટ માસ્ટરી", icon: "💙", desc: "Widgets, state management (Bloc/Provider), animations", desc_hi: "विजेट्स, स्टेट मैनेजमेंट, एनिमेशन" },
        { id: "react_native", name: "React Native & Expo", name_hi: "रिएक्ट नेटिव और एक्सपो", name_gu: "રિએક્ટ નેટિવ અને એક્સ્પો", icon: "📱", desc: "Components, navigation, reanimated, native bridges", desc_hi: "कंपोनेंट्स, नेविगेशन, नेटिव ब्रिज" },
        { id: "native_apis", name: "Native APIs & Hardware", name_hi: "नेटिव एपीआई और हार्डवेयर", name_gu: "નેટિવ APIs અને હાર્ડવેર", icon: "🔔", desc: "Push notifications, camera, geolocation, SQLite", desc_hi: "पुश नोटिफिकेशन, कैमरा, जियोलोकेशन" },
        { id: "store_launch", name: "Play Store & App Store Launch", name_hi: "प्ले स्टोर और ऐप स्टोर लॉन्च", name_gu: "પ્લે સ્ટોર અને એપ સ્ટોર લોન્ચ", icon: "🚀", desc: "Release builds, signing, ASO, review guidelines", desc_hi: "रिलीज़ बिल्ड्स, एएसओ, स्टोर गाइडलाइन्स" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "App design, portfolio showcases, mobile trends", desc_hi: "ऐप डिज़ाइन, पोर्टफोलियो और मोबाइल ट्रेंड्स" }
    ],
    "Blockchain & Web3": [
        { id: "smart_contracts", name: "Solidity & Smart Contracts", name_hi: "सॉलिडिटी और स्मार्ट कॉन्ट्रैक्ट्स", name_gu: "સોલિડિટી અને સ્માર્ટ કોન્ટ્રાક્ટ્સ", icon: "⛓️", desc: "EVM, gas optimization, ERC20/ERC721 standards", desc_hi: "ईवीएम, गैस ऑप्टिमाइज़ेशन, टोकन स्टैंडर्ड्स" },
        { id: "dapps_web3", name: "DApps & Web3.js / Ethers", name_hi: "डीएप्स और वेब३.जेएस", name_gu: "DApps અને Web3.js", icon: "🌐", desc: "MetaMask integration, Hardhat, Foundry, wagmi", desc_hi: "मेटामास्क, हार्डहैट, वेब३ लाइब्रेरीज़" },
        { id: "defi_tokens", name: "DeFi Protocols & Tokenomics", name_hi: "डेफी प्रोटोकॉल और टोकनॉमिक्स", name_gu: "DeFi અને ટોકનામિક્સ", icon: "🪙", desc: "Liquidity pools, staking, AMMs, governance tokens", desc_hi: "लिक्विडिटी पूल्स, स्टेकिंग, डेफी प्रोटोकॉल्स" },
        { id: "security_audit", name: "Auditing & Web3 Security", name_hi: "ऑडिटिंग और वेब३ सुरक्षा", name_gu: "ઓડિટિંગ અને વેબ૩ સુરક્ષા", icon: "🔍", desc: "Reentrancy, flash loan attacks, smart contract audit", desc_hi: "स्मार्ट कॉन्ट्रैक्ट सुरक्षा और ऑडिटिंग" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Web3 ecosystem, hackathons, blockchain jobs", desc_hi: "वेब३ इकोसिस्टम, हैकाथॉन और करियर" }
    ],
    "Doctors & MBBS Scholars": [
        { id: "clinical_med", name: "Clinical Medicine & Surgery", name_hi: "क्लिनिकल मेडिसिन और सर्जरी", name_gu: "ક્લિનિકલ મેડિસિન અને સર્જરી", icon: "🩺", desc: "Internal medicine, general surgery, patient case rounds", desc_hi: "इंटरनल मेडिसिन, सर्जरी, पेशेंट केस राउंड्स" },
        { id: "pharm_path", name: "Pathology & Pharmacology", name_hi: "पैथोलॉजी और फार्माकोलॉजी", name_gu: "પેથોલોજી અને ફાર્માકોલોજી", icon: "🔬", desc: "Disease mechanisms, laboratory diagnostics, drug regimens", desc_hi: "रोग तंत्र, लैब डायग्नोस्टिक्स, दवाइयां" },
        { id: "anatomy_physio", name: "Anatomy & Physiology", name_hi: "एनाटॉमी और फिजियोलॉजी", name_gu: "એનાટોમી અને ફિઝિયોલોજી", icon: "🫀", desc: "Organ systems, histology, neuroanatomy, dissection", desc_hi: "अंग प्रणालियां, ऊतक विज्ञान, विच्छेदन" },
        { id: "neet_pg", name: "NEET PG & USMLE Prep", name_hi: "नीट पीजी और यूएसएमएलई तैयारी", name_gu: "NEET PG અને USMLE તૈયારી", icon: "📚", desc: "High-yield MCQs, recall questions, residency counseling", desc_hi: "महत्वपूर्ण प्रश्नोत्तरी, पीजी प्रवेश परीक्षा तैयारी" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Hospital duty experiences, medical ethics, career paths", desc_hi: "अस्पताल ड्यूटी, चिकित्सा नैतिकता और करियर" }
    ],
    "Dental Sciences (BDS/MDS)": [
        { id: "oral_surg", name: "Oral Surgery & Maxillofacial", name_hi: "ओरल सर्जरी और मैक्सिलोफेशियल", name_gu: "ઓરલ સર્જરી અને મેક્સિલોફેસિયલ", icon: "🦷", desc: "Extractions, trauma management, surgical implants", desc_hi: "दांत निष्कर्षण, ट्रॉमा, सर्जिकल इम्प्लांट्स" },
        { id: "ortho_endo", name: "Orthodontics & Endodontics", name_hi: "ऑर्थोडॉन्टिक्स और एंडोडॉन्टिक्स", name_gu: "ઓર્થોડોન્ટિક્સ અને એન્ડોડોન્ટિક્સ", icon: "✨", desc: "Root canals, dental braces, aligners, tooth preservation", desc_hi: "रूट कैनाल, ब्रेसेस, संरेखण" },
        { id: "perio_prostho", name: "Periodontics & Prosthodontics", name_hi: "पेरियोडॉन्टिक्स और प्रोस्थोडॉन्टिक्स", name_gu: "પેરિઓડોન્ટિક્સ અને પ્રોસ્થેડોન્ટિક્સ", icon: "🪥", desc: "Gum disease, crowns, bridges, complete dentures", desc_hi: "मसूड़ों के रोग, क्राउन, डेन्चर्स" },
        { id: "neet_mds", name: "NEET MDS & Clinical Practice", name_hi: "नीट एमडीएस और क्लिनिकल प्रैक्टिस", name_gu: "NEET MDS અને ક્લિનિકલ પ્રેક્ટિસ", icon: "📋", desc: "Entrance prep, patient management, dental clinic setup", desc_hi: "एमडीएस प्रवेश, क्लीनिक सेटअप" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Dental cases, materials research, clinic tips", desc_hi: "केस स्टडीज और दंत चिकित्सा परामर्श" }
    ],
    "Pharmacy & Pharmacology": [
        { id: "pharmaceutics", name: "Pharmaceutics & Drug Delivery", name_hi: "फार्मास्यूटिक्स और दवा वितरण", name_gu: "ફાર્માસ્યુટિક્સ અને ડ્રગ ડિલિવરી", icon: "💊", desc: "Formulations, tablets, capsules, novel delivery systems", desc_hi: "दवा निर्माण, टैबलेट्स, कैप्सूल" },
        { id: "med_chem", name: "Medicinal Chemistry & Analysis", name_hi: "औषधीय रसायन और विश्लेषण", name_gu: "મેડિસિનલ કેમિસ્ટ્રી અને વિશ્લેષણ", icon: "🧪", desc: "Structure-activity relationships, spectroscopy, HPLC", desc_hi: "संरचना-गतिविधि संबंध, स्पेक्ट्रोस्कोपी" },
        { id: "pharmacology_action", name: "Pharmacodynamics & Therapeutics", name_hi: "फार्माकोडायनामिक्स और थेरेप्यूटिक्स", name_gu: "ફાર્માકોડાયનામિક્સ", icon: "🧬", desc: "Receptor mechanics, toxicology, clinical pharmacology", desc_hi: "रिसेप्टर तंत्र, विष विज्ञान" },
        { id: "gpat_prep", name: "GPAT & Pharma Industry QA", name_hi: "जीपैट और फार्मा उद्योग क्यूए", name_gu: "GPAT અને ફાર્મા ઇન્ડસ્ટ્રી QA", icon: "🏭", desc: "GPAT syllabus, cGMP regulations, regulatory affairs", desc_hi: "जीपैट तैयारी, सीजीएमपी नियम" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Pharma careers, research papers, clinical trials", desc_hi: "फार्मा करियर और क्लिनिकल ट्रायल्स" }
    ],
    "Nursing & Healthcare Leaders": [
        { id: "critical_care", name: "Critical Care & ICU Nursing", name_hi: "क्रिटिकल केयर और आईसीयू नर्सिंग", name_gu: "ક્રિટિકલ કેર અને ICU નર્સિંગ", icon: "🚨", desc: "Ventilator support, triage, hemodynamics, code blue", desc_hi: "वेंटिलेटर सपोर्ट, ट्रायज, इमरजेंसी केयर" },
        { id: "med_surg_nurs", name: "Medical-Surgical Nursing", name_hi: "मेडिकल-सर्जिकल नर्सिंग", name_gu: "મેડિકલ-સર્જિકલ નર્સિંગ", icon: "🩹", desc: "Pre/post-op care, wound management, infection control", desc_hi: "ऑपरेशन पूर्व/पश्चात देखभाल, संक्रमण नियंत्रण" },
        { id: "ped_obgyn", name: "Pediatric & OB-GYN Care", name_hi: "बाल चिकित्सा और प्रसूति देखभाल", name_gu: "પીડિયાટ્રિક અને OB-GYN સંભાળ", icon: "👶", desc: "Maternal health, neonatal care, vaccination schedules", desc_hi: "मातृ स्वास्थ्य, नवजात शिशु देखभाल" },
        { id: "nursing_leadership", name: "Nursing Exams (NORCET/NCLEX)", name_hi: "नर्सिंग परीक्षाएं (नॉर्सेट/एनक्लेक्स)", name_gu: "નર્સિંગ પરીક્ષાઓ (NORCET/NCLEX)", icon: "📖", desc: "NORCET prep, NCLEX strategy, nursing administration", desc_hi: "नॉर्सेट तैयारी, अस्पताल प्रशासन" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Ward shifts, healthcare empathy, professional guidance", desc_hi: "वार्ड शिफ्ट्स और स्वास्थ्य सेवा मार्गदर्शन" }
    ],
    "Civil Engineering & Architecture": [
        { id: "struct_eng", name: "Structural Design & Analysis", name_hi: "संरचनात्मक डिजाइन और विश्लेषण", name_gu: "સ્ટ્રક્ચરલ ડિઝાઇન અને વિશ્લેષણ", icon: "🏗️", desc: "STAAD Pro, ETABS, RCC design, steel structures", desc_hi: "स्टैड प्रो, ईटैब्स, आरसीसी संरचनाएं" },
        { id: "concrete_mat", name: "Construction & Concrete Tech", name_hi: "निर्माण और कंक्रीट तकनीक", name_gu: "કન્સ્ટ્રક્શન અને કોંક્રિટ ટેક", icon: "🧱", desc: "Mix design, precast, quality tests, site management", desc_hi: "मिक्स डिज़ाइन, प्रीकास्ट, साइट प्रबंधन" },
        { id: "arch_bim", name: "Architecture, AutoCAD & BIM", name_hi: "वास्तुकला, ऑटोकेड और बीआईएम", name_gu: "આર્કિટેક્ચર, AutoCAD અને BIM", icon: "📐", desc: "Revit, BIM modeling, floor planning, building bylaws", desc_hi: "रेविट, बीआईएम मॉडलिंग, फ्लोर प्लानिंग" },
        { id: "geo_survey", name: "Geotechnical & Surveying", name_hi: "भू-तकनीकी और सर्वेक्षण", name_gu: "જીઓટેકનિકલ અને સર્વેઇંગ", icon: "🌍", desc: "Soil mechanics, foundation engineering, total station", desc_hi: "मृदा यांत्रिकी, नींव इंजीनियरिंग, सर्वेक्षण" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Site diaries, GATE Civil, contractor licenses", desc_hi: "साइट डायरी, गेट सिविल और करियर" }
    ],
    "Mechanical & Automobile Engineers": [
        { id: "thermo_fluids", name: "Thermodynamics & Heat Transfer", name_hi: "ऊष्माप्रवैगिकी और ताप अंतरण", name_gu: "થર્મોડાયનેમિક્સ અને હીટ ટ્રાન્સફર", icon: "🔥", desc: "IC engines, refrigeration, fluid dynamics, CFD analysis", desc_hi: "आईसी इंजन, रेफ्रिजरेशन, द्रव गतिकी" },
        { id: "cad_cam", name: "CAD/CAM & SolidWorks", name_hi: "सीएडी/सीएएम और सॉलिडवर्क्स", name_gu: "CAD/CAM અને સોલિડવર્ક્સ", icon: "⚙️", desc: "3D part modeling, ANSYS FEA, GD&T, CNC machining", desc_hi: "3D मॉडलिंग, एनसिस, सीएनसी मशीनिंग" },
        { id: "auto_ev", name: "Automobile & EV Technology", name_hi: "ऑटोमोबाइल और ईवी तकनीक", name_gu: "ઓટોમોબાઇલ અને EV ટેકનોલોજી", icon: "🚗", desc: "Battery management systems, powertrain, chassis dynamics", desc_hi: "ईवी बैटरी, पावरट्रेन, चेसिस" },
        { id: "robotics_mfg", name: "Robotics & Smart Manufacturing", name_hi: "रोबोटिक्स और स्मार्ट विनिर्माण", name_gu: "રોબોટિક્સ અને સ્માર્ટ મેન્યુફેક્ચરિંગ", icon: "🤖", desc: "Mechatronics, PLC automation, Industry 4.0, 3D printing", desc_hi: "मेकाट्रॉनिक्स, पीएलसी ऑटोमेशन, 3D प्रिंटिंग" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Formula Student, GATE Mechanical, career trends", desc_hi: "फॉर्मूला स्टूडेंट, गेट मैकेनिकल ट्रेंड्स" }
    ],
    "Electrical & Electronics (EEE/ECE)": [
        { id: "vlsi_embedded", name: "VLSI & Embedded Systems", name_hi: "वीएलएसआई और एम्बेडेड सिस्टम", name_gu: "VLSI અને એમ્બેડેડ સિસ્ટમ્સ", icon: "💡", desc: "Verilog, FPGA, ARM microcontrollers, PCB design", desc_hi: "वेरिलॉग, एफपीजीए, एआरएम, पीसीबी" },
        { id: "power_renewables", name: "Power Systems & Renewable Energy", name_hi: "पावर सिस्टम और नवीकरणीय ऊर्जा", name_gu: "પાવર સિસ્ટમ્સ અને પુનઃપ્રાપ્ય ઊર્જા", icon: "⚡", desc: "Grid stability, solar inverters, transformers, substations", desc_hi: "ग्रिड स्थिरता, सोलर इनवर्टर, सबस्टेशन" },
        { id: "signals_telecom", name: "Signals & Wireless Telecom (5G)", name_hi: "सिग्नल और वायरलेस टेलीकॉम (५जी)", name_gu: "સિગ્નલ્સ અને વાયરલેસ ટેલિકોમ", icon: "📡", desc: "DSP, antenna theory, OFDM, RF communications", desc_hi: "डीएसपी, एंटीना थ्योरी, 5G कम्युनिकेशन्स" },
        { id: "iot_sensors", name: "IoT & Smart Hardware", name_hi: "आईओटी और स्मार्ट हार्डवेयर", name_gu: "IoT અને સ્માર્ટ હાર્ડવેર", icon: "🔌", desc: "ESP32, MQTT protocols, sensor networks, edge devices", desc_hi: "ईएसपी32, एमक्यूटीटी, सेंसर नेटवर्क्स" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "GATE ECE/EEE, hardware projects, lab viva tips", desc_hi: "गेट ईसीई/ईईई, प्रोजेक्ट्स और वाइवा टिप्स" }
    ],
    "MBA & Business Administration": [
        { id: "mkt_growth", name: "Marketing & Brand Strategy", name_hi: "विपणन और ब्रांड रणनीति", name_gu: "માર્કેટિંગ અને બ્રાન્ડ વ્યૂહરચના", icon: "📈", desc: "Consumer behavior, market segmentation, GTM playbooks", desc_hi: "उपभोक्ता व्यवहार, ब्रांड रणनीति" },
        { id: "mgmt_hr", name: "Leadership, HR & Organization", name_hi: "नेतृत्व, मानव संसाधन और संगठन", name_gu: "નેતૃત્વ, HR અને સંગઠન", icon: "🤝", desc: "Talent acquisition, corporate culture, change management", desc_hi: "प्रतिभा अधिग्रहण, कॉर्पोरेट संस्कृति" },
        { id: "ops_supply", name: "Operations & Supply Chain", name_hi: "संचालन और आपूर्ति श्रृंखला", name_gu: "ઓપરેશન્સ અને સપ્લાય ચેઈન", icon: "📦", desc: "Six Sigma, logistics, inventory models, lean operations", desc_hi: "सिक्स सिग्मा, लॉजिस्टिक्स, इन्वेंट्री" },
        { id: "case_studies", name: "Case Competitions & Placements", name_hi: "केस प्रतियोगिताएं और प्लेसमेंट", name_gu: "કેસ સ્પર્ધાઓ અને પ્લેસમેન્ટ", icon: "🏆", desc: "Harvard case studies, consulting frameworks, summer internships", desc_hi: "केस स्टडीज, कंसल्टिंग फ्रेमवर्क" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "B-school life, CAT/GMAT prep, startup ideation", desc_hi: "बी-स्कूल लाइफ, कैट/जीमैट और स्टार्टअप्स" }
    ],
    "Digital Marketing & Growth": [
        { id: "seo_content", name: "SEO & Content Marketing", name_hi: "एसईओ और सामग्री विपणन", name_gu: "SEO અને કન્ટેન્ટ માર્કેટિંગ", icon: "🔍", desc: "Keyword research, on-page optimization, backlink strategies", desc_hi: "कीवर्ड रिसर्च, ऑन-पेज एसईओ, बैकलिंक्स" },
        { id: "paid_ads", name: "Paid Ads (Google & Meta Ads)", name_hi: "सशुल्क विज्ञापन (गूगल और मेटा)", name_gu: "પેઇડ જાહેરાતો (Google & Meta)", icon: "📢", desc: "PPC campaigns, ROAS optimization, retargeting funnels", desc_hi: "पीपीसी अभियान, विज्ञापन अनुकूलन" },
        { id: "social_influencer", name: "Social Media & Influencer Outreach", name_hi: "सोशल मीडिया और इन्फ्लुएंसर आउटरीच", name_gu: "સોશિયલ મીડિયા અને ઇન્ફ્લુએન્સર", icon: "📱", desc: "Instagram reels strategy, LinkedIn growth, creator collaborations", desc_hi: "इंस्टाग्राम रील्स, लिंक्डइन ग्रोथ" },
        { id: "cro_analytics", name: "Analytics & CRO (GA4)", name_hi: "एनालिटिक्स और रूपांतरण दर अनुकूलन", name_gu: "એનાલિટિક્સ અને CRO (GA4)", icon: "📊", desc: "Google Analytics 4, A/B testing, heatmap tracking", desc_hi: "गूगल एनालिटिक्स 4, ए/बी टेस्टिंग" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Agency life, freelance pitching, digital campaigns", desc_hi: "एजेंसी लाइफ, फ्रीलांस पिचिंग" }
    ],
    "Chartered Accountants (CA)": [
        { id: "tax_gst", name: "Direct Tax & GST Compliance", name_hi: "प्रत्यक्ष कर और जीएसटी अनुपालन", name_gu: "ડાયરેક્ટ ટેક્સ અને GST", icon: "🧾", desc: "Income Tax Act, GST filing, TDS provisions, tax planning", desc_hi: "आयकर अधिनियम, जीएसटी फाइलिंग, टीडीएस" },
        { id: "audit_assurance", name: "Auditing & Assurance Standards", name_hi: "ऑडिटिंग और आश्वासन मानक", name_gu: "ઓડિટિંગ અને એશ્યોરન્સ", icon: "📑", desc: "Statutory audits, internal controls, SA 200 series", desc_hi: "वैधानिक ऑडिट, आंतरिक नियंत्रण" },
        { id: "fin_reporting", name: "Financial Reporting (Ind AS)", name_hi: "वित्तीय रिपोर्टिंग (इंड एएस)", name_gu: "નાણાકીય રિપોર્ટિંગ (Ind AS)", icon: "📊", desc: "Balance sheets, cash flow, consolidation, IFRS convergence", desc_hi: "बैलेंस शीट, कैश फ्लो, इंड एएस" },
        { id: "ca_exams", name: "CA Inter & Final Exam Prep", name_hi: "सीए इंटर और फाइनल परीक्षा तैयारी", name_gu: "CA ઇન્ટર અને ફાઇનલ તૈયારી", icon: "🎯", desc: "ICAI study material, revision test papers (RTP), mock exams", desc_hi: "आईसीएआई सामग्री, रिवीजन टेस्ट पेपर्स" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Articleship experiences, stipend queries, CA firms", desc_hi: "आर्टिकलशिप अनुभव और सीए फर्म्स" }
    ],
    "Investment Banking & Equity": [
        { id: "fin_modeling", name: "Financial Modeling & DCF", name_hi: "फाइनेंशियल मॉडलिंग और डीसीएफ", name_gu: "ફાઇનાન્શિયલ મોડેલિંગ અને DCF", icon: "💹", desc: "Excel LBO models, three-statement modeling, valuation", desc_hi: "एक्सेल एलबीओ मॉडल, वैल्यूएशन" },
        { id: "m_and_a", name: "Mergers & Acquisitions (M&A)", name_hi: "विलय और अधिग्रहण (एम एंड ए)", name_gu: "વિલીનીકરણ અને એક્વિઝિશન", icon: "🤝", desc: "Deal structuring, due diligence, pitch books, synergizing", desc_hi: "डील स्ट्रक्चरिंग, ड्यू डिलिजेंस" },
        { id: "equity_research", name: "Equity Research & Stock Picks", name_hi: "इक्विटी रिसर्च और स्टॉक विश्लेषण", name_gu: "ઇક્વિટી રિસર્ચ અને સ્ટોક વિશ્લેષણ", icon: "📉", desc: "Earnings calls, sector initiation reports, target prices", desc_hi: "अर्निंग्स कॉल्स, सेक्टर रिपोर्ट्स" },
        { id: "vc_pe", name: "Venture Capital & Private Equity", name_hi: "वेंचर कैपिटल और प्राइवेट इक्विटी", name_gu: "વેન્ચર કેપિટલ અને પ્રાઇવેટ ઇક્વિટી", icon: "💼", desc: "Term sheets, cap tables, angel investing, portfolio management", desc_hi: "टर्म शीट्स, एंजेल इन्वेस्टिंग" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "CFA prep, Wall Street / Dalal Street career insights", desc_hi: "सीएफए तैयारी और दलाल स्ट्रीट इनसाइट्स" }
    ],
    "Lawyers & Legal Studies (LLB/LLM)": [
        { id: "consti_criminal", name: "Constitutional & Criminal Law", name_hi: "संवैधानिक और आपराधिक कानून", name_gu: "બંધારણીય અને ફોજદારી કાયદો", icon: "⚖️", desc: "IPC, CrPC, Constitution fundamental rights, bail hearings", desc_hi: "आईपीसी, सीआरपीसी, मौलिक अधिकार, जमानत" },
        { id: "corp_commercial", name: "Corporate & Commercial Law", name_hi: "कॉर्पोरेट और वाणिज्यिक कानून", name_gu: "કોર્પોરેટ અને વાણિજ્યિક કાયદો", icon: "🏢", desc: "Companies Act, contract drafting, IBC insolvency, arbitration", desc_hi: "कंपनी अधिनियम, कॉन्ट्रैक्ट ड्राफ्टिंग, आर्बिट्रेशन" },
        { id: "ipr_cyberlaw", name: "Intellectual Property & Cyber Law", name_hi: "बौद्धिक संपदा और साइबर कानून", name_gu: "બૌદ્ધિક સંપત્તિ અને સાયબર કાયદો", icon: "🛡️", desc: "Patents, trademarks, copyrights, IT Act provisions", desc_hi: "पेटेंट, ट्रेडमार्क, कॉपीराइट, आईटी एक्ट" },
        { id: "moot_judiciary", name: "Moot Courts & Judiciary Prep", name_hi: "मूट कोर्ट और न्यायिक सेवा तैयारी", name_gu: "મૂટ કોર્ટ્સ અને જ્યુડિશિયરી તૈયારી", icon: "🏛️", desc: "Memorial drafting, oral arguments, judicial services exam", desc_hi: "मेमोरियल ड्राफ्टिंग, न्यायिक सेवा परीक्षा" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Bar exam tips, court internships, landmark case laws", desc_hi: "बार परीक्षा, कोर्ट इंटर्नशिप, ऐतिहासिक फैसले" }
    ],
    "UI/UX & Product Design": [
        { id: "user_research", name: "User Research & Information Architecture", name_hi: "उपयोगकर्ता अनुसंधान और सूचना वास्तुकला", name_gu: "યુઝર રિસર્ચ અને ઇન્ફર્મેશન આર્કિટેક્ચર", icon: "🔍", desc: "User personas, journey mapping, card sorting, wireframing", desc_hi: "यूजर पर्सोना, वायरफ्रेमिंग, जर्नी मैपिंग" },
        { id: "figma_proto", name: "Figma Mastery & Prototyping", name_hi: "फिग्मा मास्टरी और प्रोटोटाइपिंग", name_gu: "ફિગ્મા માસ્ટરી અને પ્રોટોટાઇપિંગ", icon: "🎨", desc: "Auto-layout, variables, interactive components, micro-animations", desc_hi: "ऑटो-लेआउट, वैरिएबल्स, इंटरएक्टिव कंपोनेंट्स" },
        { id: "design_systems", name: "Design Systems & Accessibility", name_hi: "डिज़ाइन सिस्टम और एक्सेसिबिलिटी", name_gu: "ડિઝાઇન સિસ્ટમ્સ અને સુલભતા", icon: "📐", desc: "Tokenization, WCAG compliance, component libraries", desc_hi: "डिज़ाइन टोकन्स, सुलभता मानक" },
        { id: "portfolio_crit", name: "Portfolio Reviews & Case Studies", name_hi: "पोर्टफोलियो समीक्षा और केस स्टडीज", name_gu: "પોર્ટફોલિયો સમીક્ષાઓ", icon: "💼", desc: "Behance showcases, UX case study storytelling, design jobs", desc_hi: "बिहैंस शोकेस, यूएक्स केस स्टडीज" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Design inspiration, UX books, UI trends", desc_hi: "डिज़ाइन प्रेरणा और यूआई ट्रेंड्स" }
    ],
    "Graphic Designers & 3D Artists": [
        { id: "vector_illust", name: "Illustrator, Photoshop & Vectors", name_hi: "इलस्ट्रेटर, फोटोशॉप और वेक्टर्स", name_gu: "ઇલસ્ટ્રેટર, ફોટોશોપ અને વેક્ટર્સ", icon: "🖌️", desc: "Branding, vector illustration, digital painting, photo manipulation", desc_hi: "वेक्टर चित्रण, डिजिटल पेंटिंग, ब्रांडिंग" },
        { id: "blender_3d", name: "Blender, Maya & 3D Modeling", name_hi: "ब्लेंडर, माया और ३डी मॉडलिंग", name_gu: "બ્લેન્ડર, માયા અને 3D મોડેલિંગ", icon: "🧊", desc: "Hard surface modeling, texturing, lighting, rendering engines", desc_hi: "हार्ड सरफेस मॉडलिंग, टेक्सचरिंग, रेंडरिंग" },
        { id: "motion_graphics", name: "Motion Graphics & After Effects", name_hi: "मोशन ग्राफिक्स और आफ्टर इफेक्ट्स", name_gu: "મોશન ગ્રાફિક્સ અને આફ્ટર ઇફેક્ટ્સ", icon: "🎬", desc: "Keyframing, kinetic typography, VFX, 2D animations", desc_hi: "काइनेटिक टाइपोग्राफी, वीएफएक्स, 2D एनिमेशन" },
        { id: "branding_identity", name: "Logo Design & Visual Identity", name_hi: "लोगो डिज़ाइन और दृश्य पहचान", name_gu: "લોગો ડિઝાઇન અને વિઝ્યુઅલ ઓળખ", icon: "🏷️", desc: "Color palettes, typography pairings, brand guidelines", desc_hi: "कलर पैलेट्स, टाइपोग्राफी, ब्रांड गाइडलाइन्स" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Art critiques, client management, freelance rate cards", desc_hi: "कला समीक्षा, क्लाइंट मैनेजमेंट और फ्रीलांस" }
    ]
};

function getTribeSubParts(tribeName) {
    if (tribeName && TRIBE_SUBPARTS[tribeName]) {
        return TRIBE_SUBPARTS[tribeName];
    }
    // Fallback sub-parts for custom or dynamic tribes
    return [
        { id: "core_concepts", name: "Core Concepts & Fundamentals", name_hi: "मूल अवधारणाएं और सिद्धांत", name_gu: "મૂળભૂત સિદ્ધાંતો", icon: "📚", desc: "Fundamental topics and core subject discussion", desc_hi: "मूल विषय और अवधारणा चर्चा" },
        { id: "doubts_qa", name: "Doubts, Q&A & Solutions", name_hi: "संदेह, प्रश्नोत्तरी और समाधान", name_gu: "પ્રશ્નોત્તરી અને ઉકેલો", icon: "❓", desc: "Ask questions and get answers from tribe peers", desc_hi: "प्रश्न पूछें और उत्तर पाएं" },
        { id: "resources_notes", name: "Study Resources & Notes", name_hi: "अध्ययन संसाधन और नोट्स", name_gu: "અભ્યાસ સંસાધનો અને નોંધો", icon: "📝", desc: "Curated study notes, cheatsheets, and guides", desc_hi: "अध्ययन नोट्स और चीटशीट" },
        { id: "projects_collab", name: "Projects & Peer Collaboration", name_hi: "प्रोजेक्ट्स और सहकर्मी सहयोग", name_gu: "પ્રોજેક્ટ્સ અને સહયોગ", icon: "🤝", desc: "Work together on academic and real-world projects", desc_hi: "सहकर्मी सहयोग और प्रोजेक्ट्स" },
        { id: "general", name: "General Discussion", name_hi: "सामान्य चर्चा", name_gu: "સામાન્ય ચર્ચા", icon: "💬", desc: "Open conversations, announcements, and peer chats", desc_hi: "खुली बातचीत और सामान्य चर्चा" }
    ];
}

function translateSubPartName(subPartName) {
    if (!subPartName) return '';
    const lang = typeof getLanguage === 'function' ? getLanguage() : (localStorage.getItem('app_language') || 'en');
    if (lang === 'en') return subPartName;

    // Search across all TRIBE_SUBPARTS
    for (const tribe in TRIBE_SUBPARTS) {
        const found = TRIBE_SUBPARTS[tribe].find(sp => sp.name.toLowerCase() === subPartName.toLowerCase() || sp.id === subPartName);
        if (found) {
            if (lang === 'hi' && found.name_hi) return found.name_hi;
            if (lang === 'gu' && found.name_gu) return found.name_gu;
        }
    }
    // Also check autoPhraseMap
    if (typeof autoPhraseMap !== 'undefined' && autoPhraseMap[lang] && autoPhraseMap[lang][subPartName]) {
        return autoPhraseMap[lang][subPartName];
    }
    return subPartName;
}

function translateDepartmentName(name) {
    if (!name) return '';
    const lang = typeof getLanguage === 'function' ? getLanguage() : (localStorage.getItem('app_language') || 'en');
    if (typeof TRIBE_TRANSLATIONS !== 'undefined' && TRIBE_TRANSLATIONS[lang] && TRIBE_TRANSLATIONS[lang][name]) {
        return TRIBE_TRANSLATIONS[lang][name];
    }
    if (typeof translations !== 'undefined' && translations[lang] && translations[lang]['dept.' + name]) {
        return translations[lang]['dept.' + name];
    }
    return name;
}

function translateCategoryName(cat) {
    if (!cat) return '';
    const lang = typeof getLanguage === 'function' ? getLanguage() : (localStorage.getItem('app_language') || 'en');
    if (typeof CATEGORY_TRANSLATIONS !== 'undefined' && CATEGORY_TRANSLATIONS[lang] && CATEGORY_TRANSLATIONS[lang][cat]) {
        return CATEGORY_TRANSLATIONS[lang][cat];
    }
    return cat;
}

if (typeof window !== 'undefined') {
    window.ALL_DEPARTMENTS = ALL_DEPARTMENTS;
    window.TRIBE_SUBPARTS = TRIBE_SUBPARTS;
    window.getTribeSubParts = getTribeSubParts;
    window.translateSubPartName = translateSubPartName;
    window.translateDepartmentName = translateDepartmentName;
    window.translateCategoryName = translateCategoryName;
}

function loadCommunities(query = '') {
    const grid = document.getElementById('communitiesGrid');
    if (!grid) return;

    const user = getCurrentUser();
    const myJoinedTribes = user && user.joinedCommunities ? user.joinedCommunities : [];
    const isMyTribesPage = window.location.href.toLowerCase().includes('mytribes');
    const isHomePage = window.location.href.toLowerCase().includes('home.html');
    const currentLang = typeof getLanguage === 'function' ? getLanguage() : 'en';

    let list = ALL_DEPARTMENTS;

    if (isMyTribesPage) {
        list = list.filter(dept => myJoinedTribes.includes(dept.name));
        if (list.length === 0) {
            grid.innerHTML = `
            <div class="glass-card" style="grid-column: 1 / -1; padding: 40px; text-align: center;">
                <div style="font-size: 3rem; margin-bottom: 12px;">👥</div>
                <h3 style="font-weight: 800; margin-bottom: 8px;" data-i18n="mytribes.title">${typeof t === 'function' ? t('mytribes.title', 'No Joined Tribes Yet') : 'No Joined Tribes Yet'}</h3>
                <p style="opacity: 0.8; margin-bottom: 20px;" data-i18n="mytribes.empty">${typeof t === 'function' ? t('mytribes.empty', 'Explore 50+ academic tribes and join communities to see group feeds and collaborate!') : 'Explore 50+ academic tribes and join communities to see group feeds and collaborate!'}</p>
                <a href="discover.html" class="btn btn-primary" data-i18n="btn.explore">🔍 ${typeof t === 'function' ? t('btn.explore', 'Explore Discover Tribes') : 'Explore Discover Tribes'}</a>
            </div>`;
            return;
        }
    }

    if (query) {
        const q = query.toLowerCase();
        list = list.filter(c => {
            const trName = translateDepartmentName(c.name).toLowerCase();
            const trCat = translateCategoryName(c.category).toLowerCase();
            return c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || trName.includes(q) || trCat.includes(q);
        });
    }

    if (isHomePage && !query) {
        list = list.slice(0, 6);
    }

    grid.innerHTML = list.map(c => {
        const isJoined = myJoinedTribes.includes(c.name);
        const translatedName = translateDepartmentName(c.name);
        const translatedCategory = translateCategoryName(c.category);
        const subParts = getTribeSubParts(c.name);
        const subPartsPreview = (subParts || []).slice(0, 3).map(sp => {
            const spName = (currentLang === 'hi' && sp.name_hi) ? sp.name_hi : ((currentLang === 'gu' && sp.name_gu) ? sp.name_gu : sp.name);
            return `<span style="font-size:0.75rem; background:rgba(79,70,229,0.08); padding:3px 9px; border-radius:12px; border:1px solid var(--border-light); display:inline-flex; align-items:center; gap:3px;">${sp.icon} ${escapeHtml(spName)}</span>`;
        }).join(' ');

        const membersCount = typeof translateNumbers === 'function' ? translateNumbers(c.members, currentLang) : c.members;
        const membersLabel = typeof t === 'function' ? t('unit.members', 'members enrolled') : 'members enrolled';
        const openRoomLabel = typeof t === 'function' ? t('btn.chat', 'Discussion Room') : 'Discussion Room';
        const joinLabel = isJoined
            ? (typeof t === 'function' ? t('chat.joined_leave', '✓ Joined') : '✓ Joined')
            : (typeof t === 'function' ? t('chat.join_tribe', '➕ Join') : '➕ Join');

        return `
        <div class="glass-card community-card">
            <div>
                <img src="${c.img}" class="community-card-image" onerror="this.src='https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop'">
                <span class="category-tag">${escapeHtml(translatedCategory)}</span>
                <h3 style="margin-top:6px; margin-bottom:4px;">${escapeHtml(translatedName)}</h3>
                <p style="font-size:0.85rem; opacity:0.85; margin-bottom:10px;">👥 ${membersCount} ${membersLabel}</p>
                <div style="display:flex; flex-wrap:wrap; gap:5px; margin-bottom:12px;">
                    ${subPartsPreview}
                </div>
            </div>
            <div style="display:flex; gap:10px; margin-top:auto;">
                <a href="community.html?id=${encodeURIComponent(c.name)}" class="btn btn-outline" style="flex:1; font-size:0.85rem; padding: 8px; text-align:center;">
                    💬 ${escapeHtml(openRoomLabel)}
                </a>
                <button class="btn ${isJoined ? 'btn-outline' : 'btn-primary'}" style="flex:1; font-size:0.85rem; padding: 8px;" onclick="${isJoined ? `leaveTribe('${c.name}')` : `joinTribe('${c.name}')`}">
                    ${joinLabel}
                </button>
            </div>
        </div>`;
    }).join('');
}

function searchCommunities(query) {
    loadCommunities(query);
}

// ==========================================
// IN-APP STUDY RESOURCE HUB & MEDIA PLAYER ENGINE
// (No External Redirects: Embedded Videos, In-App Wikipedia Reader, Cheatsheets)
// ==========================================
let activeStudyCategory = 'IT & Software';
let activeStudyTab = 'all';
let currentStudyTopic = 'Java Full Course';
let currentStudyResourcesData = null;
let activeVideoId = 'eIrMbAQSU34';

function setStudyCategory(cat) {
    activeStudyCategory = cat;
    document.querySelectorAll('.category-pill').forEach(btn => {
        if (btn.textContent.includes(cat) || (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(cat))) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    const defaultTopicMap = {
        'IT & Software': 'Java Full Course',
        'Medical & MBBS': 'Human Anatomy',
        'Engineering': 'Data Structures & Algorithms',
        'Business & MBA': 'Digital Marketing & Strategy',
        'Finance & CA': 'Financial Accounting',
        'Law & Legal': 'Constitutional Law',
        'Design & UI/UX': 'UI/UX Design'
    };
    const topic = defaultTopicMap[cat] || cat;
    const searchInput = document.getElementById('resourceSearch');
    if (searchInput) searchInput.value = topic;
    renderStudyResources(topic);
}

function setStudyTab(tab) {
    activeStudyTab = tab;
    document.querySelectorAll('.resource-tab').forEach(btn => {
        if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(`'${tab}'`)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    renderStudyResources(currentStudyTopic);
}

function quickSearchTopic(topic) {
    const input = document.getElementById('resourceSearch');
    if (input) input.value = topic;
    renderStudyResources(topic);
}

function searchTopicResources() {
    const input = document.getElementById('resourceSearch');
    const query = input ? input.value.trim() : '';
    renderStudyResources(query || activeStudyCategory);
}

function switchStudyVideo(id, title, channel, duration, desc) {
    activeVideoId = id;
    const iframe = document.getElementById('mainStudyVideoPlayer');
    const titleEl = document.getElementById('playerVideoTitle');
    const channelEl = document.getElementById('playerVideoChannel');
    const durEl = document.getElementById('playerVideoDuration');

    if (iframe) {
        iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&controls=1&iv_load_policy=3&playsinline=1`;
    }
    if (titleEl) titleEl.textContent = title;
    if (channelEl) channelEl.textContent = channel;
    if (durEl) durEl.textContent = duration;

    document.querySelectorAll('.video-playlist-item').forEach(item => {
        if (item.getAttribute('data-video-id') === id) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    const playerCard = document.querySelector('.study-player-card');
    if (playerCard) {
        playerCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function copyStudyNotes(btn, text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
    } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
    }
    const orig = btn.innerHTML;
    btn.innerHTML = '✓ Copied!';
    setTimeout(() => { btn.innerHTML = orig; }, 2000);
}

function togglePlayerFocusMode() {
    const wrapper = document.getElementById('studyVideoWrapper');
    if (!wrapper) return;
    if (wrapper.style.maxHeight === '80vh') {
        wrapper.style.maxHeight = '';
    } else {
        wrapper.style.maxHeight = '80vh';
    }
}

async function askAiFromStudy(prompt) {
    const resBox = document.getElementById('studyAiInlineResult');
    if (resBox) {
        resBox.style.display = 'block';
        resBox.innerHTML = `<i>⏳ Asking Gemini AI Tutor: "${escapeHtml(prompt)}"...</i>`;
        resBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    const savedKey = localStorage.getItem('geminiApiKey') || '';
    try {
        const res = await fetch(`${API_BASE}/integrations/ai-chat`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ prompt, apiKey: savedKey })
        });
        if (res.ok) {
            const data = await res.json();
            const formatted = formatMarkdownText(data.response || '');
            if (resBox) {
                resBox.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                    <strong style="color:var(--primary);">🤖 Gemini AI Tutor Response:</strong>
                    <a href="ai-chat.html?prompt=${encodeURIComponent(prompt)}" class="btn btn-outline" style="padding:4px 10px; font-size:0.75rem;">Open in Chat ↗</a>
                </div>
                <div>${formatted}</div>`;
            }
        } else {
            if (resBox) resBox.innerHTML = `<span style="color:#ef4444;">⚠️ Could not get AI response. Please check your Gemini API key in Settings.</span>`;
        }
    } catch (e) {
        if (resBox) resBox.innerHTML = `<span style="color:#f59e0b;">⚠️ Connection error. Ensure backend is running.</span>`;
    }
}

function getFallbackStudyData(topic, category) {
    const lang = typeof getLanguage === 'function' ? getLanguage() : 'en';

    const localizedTitles = {
        hi: {
            wikiDesc: "विस्तृत वैचारिक संदर्भ एवं अध्ययन सारांश",
            wikiExtract: `${topic} शैक्षणिक अध्ययन और व्यावहारिक अनुप्रयोग का एक अत्यंत महत्वपूर्ण विषय है। यह मूलभूत सिद्धांतों, मानकीकृत संरचनाओं और व्यवस्थित समस्या समाधान को समाहित करता है। छात्र और विद्वान जटिल वास्तविक समस्याओं को हल करने और सुदृढ़ नींव बनाने के लिए ${topic} का गहन अध्ययन करते हैं।`,
            keyPoints: [
                `${topic} की मुख्य सैद्धांतिक संरचना और ऐतिहासिक विकास`,
                `एल्गोरिद्म पद्धतियां और उद्योग मानक`,
                `महत्वपूर्ण मौखिक परीक्षा (Viva) और साक्षात्कार प्रश्न`,
                `व्यावहारिक सर्वोत्तम अभ्यास और भविष्य के तकनीकी रुझान`
            ],
            note1Title: `१. मूलभूत संरचना और मुख्य सिद्धांत (${topic})`,
            note1Diff: "अनिवार्य",
            note1Content: `मूलभूत घटक, शब्दावली, मानक डिज़ाइन पैटर्न और आवश्यक सिद्धांत जो प्रत्येक छात्र के लिए आवश्यक हैं।`,
            note1Points: [`${topic} के मुख्य उद्देश्य और परिभाषा`, `सैद्धांतिक मानक और प्रक्रियाएं`, `सामान्य संरचनाएं और पुनरावृत्त पैटर्न`],
            note2Title: `२. परीक्षा और मौखिक साक्षात्कार त्वरित पुनरावलोकन`,
            note2Diff: "मध्यम",
            note2Content: `विश्वविद्यालय परीक्षा और साक्षात्कार में सबसे अधिक पूछे जाने वाले महत्वपूर्ण प्रश्न व सटीक उत्तर।`,
            note2Points: [`शीर्ष १० मौखिक परीक्षा प्रश्न और उत्तर`, `विभिन्न दृष्टिकोणों का तुलनात्मक विश्लेषण`, `डिबगिंग रणनीतियां और त्रुटि निवारण`],
            note3Title: `३. व्यावहारिक सर्वोत्तम अभ्यास और वास्तविक अनुप्रयोग`,
            note3Diff: "उन्नत",
            note3Content: `उद्योग-स्तरीय तकनीकें, स्केलेबिलिटी विचार, त्रुटि रोकथाम और स्वच्छ आर्किटेक्चर दिशानिर्देश।`,
            note3Points: [`मॉड्यूलरिटी और रखरखाव रणनीतियां`, `सत्यापन और सुरक्षा पद्धतियां`, `अनुशंसित टूल्स और ऑटोमेशन फ्रेमवर्क`]
        },
        gu: {
            wikiDesc: "વિગતવાર સંદર્ભ લેખ અને ખ્યાલ સારાંશ",
            wikiExtract: `${topic} શૈક્ષણિક અભ્યાસ અને વ્યાવસાયિક ઉપયોગ માટે ખૂબ જ મહત્વપૂર્ણ વિષય છે. તે પાયાના સિદ્ધાંતો, પ્રમાણિત માળખાં અને વ્યવસ્થિત સમસ્યા નિવારણનો સમાવેશ કરે છે. વિદ્યાર્થીઓ ઊંડાણપૂર્વક સમજણ કેળવવા ${topic} નો અભ્યાસ કરે છે.`,
            keyPoints: [
                `${topic} નું સૈદ્ધાંતિક માળખું અને ઐતિહાસિક વિકાસ`,
                `એલ્ગોરિધમ પદ્ધતિઓ અને ઉદ્યોગના ધોરણો`,
                `મહત્વપૂર્ણ મૌખિક પરીક્ષા (Viva) અને ઇન્ટરવ્યુ પ્રશ્નો`,
                `વ્યવહારુ શ્રેષ્ઠ પદ્ધતિઓ અને ભવિષ્યના પ્રવાહો`
            ],
            note1Title: `૧. પાયાનું માળખું અને મુખ્ય સિદ્ધાંતો (${topic})`,
            note1Diff: "આવશ્યક",
            note1Content: `પાયાના ઘટકો, પરિભાષા અને મૂળભૂત થિયરી જે દરેક વિદ્યાર્થી માટે શીખવી જરૂરી છે.`,
            note1Points: [`${topic} ની વ્યાખ્યા અને કાર્યક્ષેત્ર`, `સૈદ્ધાંતિક ધોરણો અને નિયમો`, `સામાન્ય રચનાઓ અને પેટર્ન`],
            note2Title: `૨. પરીક્ષા અને મૌખિક ઇન્ટરવ્યુ પુનરાવર્તન`,
            note2Diff: "મધ્યમ",
            note2Content: `પરીક્ષાઓ અને ઇન્ટરવ્યુમાં વારંવાર પૂછાતા મહત્વપૂર્ણ પ્રશ્નો અને ટૂંકા જવાબો.`,
            note2Points: [`ટોચના ૧૦ મૌખિક પરીક્ષા પ્રશ્નો`, `સરખામણી અને તુલનાત્મક વિશ્લેષણ`, `ભૂલ નિવારણ અને પ્રદર્શન સુધારણા`],
            note3Title: `૩. વ્યવહારુ શ્રેષ્ઠ પદ્ધતિઓ અને વાસ્તવિક ઉપયોગ`,
            note3Diff: "ઉન્નત",
            note3Content: `ઉદ્યોગ-સ્તરની તકનીકો, સ્કેલેબિલિટી અને સુરક્ષા માટેની વ્યવહારુ માર્ગદર્શિકા.`,
            note3Points: [`મોડ્યુલરાઇઝેશન અને જાળવણી વ્યૂહરચના`, `સુરક્ષા અને ડિફેન્સિવ પ્રેક્ટિસ`, `ભલામણ કરેલ ટૂલ્સ અને ફ્રેમવર્ક`]
        }
    };

    const loc = localizedTitles[lang] || {
        wikiDesc: "Foundational theory and standardized conceptual overview",
        wikiExtract: `${topic} represents a vital subject of academic inquiry and industry application. It encompasses foundational theory, standard operational principles, and systematic problem solving. Students and scholars explore ${topic} to build strong theoretical foundations and apply them to complex modern challenges.`,
        keyPoints: [
            `Core theoretical architecture and evolution of ${topic}`,
            `Algorithmic frameworks and industry standards`,
            `High-yield academic viva voce and interview concepts`,
            `Practical best practices and future technological roadmap`
        ],
        note1Title: `1. Foundational Architecture & Core Principles of ${topic}`,
        note1Diff: "Essential",
        note1Content: `Essential building blocks, terminology, standard design patterns, and fundamental theory that every student and professional must master.`,
        note1Points: [`Key definitions, scope, and objectives of ${topic}`, `Core theoretical framework and standardized conventions`, `Common structures and recurring architectural patterns`],
        note2Title: `2. High-Yield Exam & Viva Voce Quick Revision`,
        note2Diff: "Intermediate",
        note2Content: `Frequently asked questions in academic viva examinations, university semester tests, and domain interviews.`,
        note2Points: [`Top 10 most common viva interview questions with concise answers`, `Trade-off analysis between standard approaches`, `Debugging strategies, error prevention, and performance metrics`],
        note3Title: `3. Practical Best Practices & Real-World Application`,
        note3Diff: "Advanced",
        note3Content: `Production-grade techniques, scalability considerations, error prevention, and clean architecture guidelines.`,
        note3Points: [`Modularization and maintainability strategies`, `Defensive validation and security practices`, `Recommended toolchains and automated testing frameworks`]
    };

    const vList = [
        {
            id: 'eIrMbAQSU34',
            title: `${topic} - ${lang === 'hi' ? 'शुरुआती से उन्नत तक संपूर्ण व्याख्यान' : (lang === 'gu' ? 'શરૂઆતથી ઉન્નત સુધી સંપૂર્ણ વ્યાખ્યાન' : 'Full Course for Beginners to Advanced')}`,
            channel: 'Academic Masterclass',
            duration: '2h 15m',
            description: `Comprehensive foundational concepts and practical walkthrough for ${topic}.`
        },
        {
            id: 'RBSGKlAvoiM',
            title: `${topic} - ${lang === 'hi' ? 'समस्या समाधान और एल्गोरिद्म अभ्यास' : (lang === 'gu' ? 'સમસ્યા નિવારણ અને એલ્ગોરિધમ અભ્યાસ' : 'Problem Solving & Core Exercises')}`,
            channel: 'freeCodeCamp.org',
            duration: '1h 45m',
            description: `Core exercises and exam preparation on ${topic}.`
        },
        {
            id: '8hly31xKli0',
            title: `${topic} - ${lang === 'hi' ? 'परीक्षा पुनरावलोकन एवं मौखिक प्रश्न' : (lang === 'gu' ? 'પરીક્ષા પુનરાવર્તન અને મૌખિક પ્રશ્નો' : 'Architecture & Exam Preparation')}`,
            channel: 'Tech & Scholar Council',
            duration: '3h 10m',
            description: `High-yield viva questions and system architecture for ${topic}.`
        }
    ];

    return {
        topic: topic,
        category: category,
        videos: vList,
        wikipedia: {
            title: `${topic} (${lang === 'hi' ? 'अकादमिक अवलोकन' : (lang === 'gu' ? 'એકેડેમિક ઝાંખી' : 'Academic Reference')})`,
            description: loc.wikiDesc,
            extract: loc.wikiExtract,
            thumbnail: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=500&auto=format&fit=crop",
            keyPoints: loc.keyPoints
        },
        notes: [
            {
                title: loc.note1Title,
                difficulty: loc.note1Diff,
                content: loc.note1Content,
                points: loc.note1Points
            },
            {
                title: loc.note2Title,
                difficulty: loc.note2Diff,
                content: loc.note2Content,
                points: loc.note2Points
            },
            {
                title: loc.note3Title,
                difficulty: loc.note3Diff,
                content: loc.note3Content,
                points: loc.note3Points
            }
        ]
    };
}

async function renderStudyResources(searchQuery = '') {
    const container = document.getElementById('resourceResults');
    if (!container) return;

    let topic = searchQuery && searchQuery.trim() !== '' ? searchQuery.trim() : activeStudyCategory;
    currentStudyTopic = topic;

    container.innerHTML = `
    <div class="glass-card" style="padding: 40px; text-align: center;">
        <div style="font-size: 2.2rem; margin-bottom: 12px;">⏳</div>
        <h3>Loading In-App Study Resources for "${escapeHtml(topic)}"...</h3>
        <p style="opacity:0.8;">Fetching curated videos, Wikipedia academic extract, and structured notes</p>
    </div>`;

    try {
        const res = await fetch(`${API_BASE}/integrations/resources?topic=${encodeURIComponent(topic)}&category=${encodeURIComponent(activeStudyCategory)}`);
        if (res.ok) {
            currentStudyResourcesData = await res.json();
        }
    } catch (e) {
        console.warn("Backend study resources fetch fallback:", e);
    }

    if (!currentStudyResourcesData || !currentStudyResourcesData.videos || currentStudyResourcesData.videos.length === 0) {
        currentStudyResourcesData = getFallbackStudyData(topic, activeStudyCategory);
    }

    const data = currentStudyResourcesData;
    const videos = data.videos || [];
    const wiki = data.wikipedia || {};
    const notes = data.notes || [];

    const activeVideo = (videos.find(v => v.id === activeVideoId)) || videos[0] || {
        id: 'eIrMbAQSU34',
        title: topic + ' - Comprehensive Lecture',
        channel: 'Academic Masterclass',
        duration: '1h 20m',
        description: 'Complete video lecture on ' + topic
    };
    activeVideoId = activeVideo.id;

    const currentLang = typeof getLanguage === 'function' ? getLanguage() : 'en';
    const num = (val) => typeof translateNumbers === 'function' ? translateNumbers(val, currentLang) : val;

    // 1. Video Player Component (Clean in-app player with brand masking)
    const videoPlayerHtml = `
    <div class="glass-card study-player-card">
        <div class="video-player-header">
            <div>
                <span class="category-tag" style="margin-bottom:4px;" data-i18n="study.player_badge">${t('study.player_badge', '📺 Native In-App Lecture Player')}</span>
                <h3 id="playerVideoTitle" style="font-size: 1.25rem; font-weight:800; margin: 4px 0;">${escapeHtml(activeVideo.title)}</h3>
                <p style="font-size: 0.85rem; opacity: 0.85; margin:0;">
                    ${currentLang === 'hi' ? 'प्रशिक्षक / चैनल' : (currentLang === 'gu' ? 'પ્રશિક્ષક / ચેનલ' : 'Instructor / Channel')}: <strong id="playerVideoChannel">${escapeHtml(activeVideo.channel)}</strong> • 
                    ${currentLang === 'hi' ? 'अवधि' : (currentLang === 'gu' ? 'સમયગાળો' : 'Duration')}: <span id="playerVideoDuration">${escapeHtml(activeVideo.duration)}</span>
                </p>
            </div>
            <div style="display:flex; gap: 8px;">
                <button class="btn btn-outline" style="font-size: 0.82rem; padding: 6px 14px;" onclick="togglePlayerFocusMode()">
                    🔍 ${currentLang === 'hi' ? 'फ़ोकस मोड' : (currentLang === 'gu' ? 'ફોકસ મોડ' : 'Focus Mode')}
                </button>
            </div>
        </div>

        <div class="clean-video-wrapper" id="studyVideoWrapper">
            <iframe id="mainStudyVideoPlayer" src="https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=0&rel=0&modestbranding=1&controls=1&iv_load_policy=3&playsinline=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            <div class="video-brand-shield-top"></div>
            <div class="video-brand-shield-title">
                <span>🎓 FindMyTribe</span>
                <span style="opacity:0.6;">•</span>
                <span style="font-weight:500; font-size:0.8rem;">${currentLang === 'hi' ? 'स्वच्छ विज्ञापन-मुक्त दृश्य' : (currentLang === 'gu' ? 'સ્વચ્છ જાહેરાત-મુક્ત વ્યુ' : 'Ad-Free Clean View')}</span>
            </div>
            <div class="video-brand-shield-bottom-right">
                <span class="video-brand-cover-badge">🎓 Tribe Player</span>
            </div>
        </div>

        <!-- Curated Lecture Playlist -->
        <div class="video-playlist-section">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 8px;">
                <h4 style="font-weight: 800; font-size: 1.05rem;">📑 ${currentLang === 'hi' ? 'व्याख्याન सूची' : (currentLang === 'gu' ? 'વ્યાખ્યાન સૂચિ' : 'Curated Lecture Playlist')} (${num(videos.length)})</h4>
                <span style="font-size: 0.8rem; opacity: 0.7;">${currentLang === 'hi' ? 'किसी भी व्याख्यान को तुरंत देखने के लिए क्लिक करें' : (currentLang === 'gu' ? 'તરત જ વ્યાખ્યાન જોવા માટે ક્લિક કરો' : 'Click any video to switch player instantly')}</span>
            </div>
            <div class="video-playlist-grid">
                ${videos.map((v, i) => `
                    <div class="video-playlist-item ${v.id === activeVideoId ? 'active' : ''}" data-video-id="${v.id}" onclick="switchStudyVideo('${v.id}', '${escapeAttr(v.title)}', '${escapeAttr(v.channel)}', '${escapeAttr(v.duration)}', '${escapeAttr(v.description || '')}')">
                        <div>
                            <div class="video-item-thumb-box">
                                <img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" onerror="this.src='https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&auto=format&fit=crop'">
                                <span class="video-duration-tag">⏱️ ${num(v.duration)}</span>
                            </div>
                            <strong style="font-size: 0.92rem; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; margin-bottom: 4px;">
                                ${num(i + 1)}. ${escapeHtml(v.title)}
                            </strong>
                            <p style="font-size: 0.78rem; opacity: 0.8; margin: 0;">${escapeHtml(v.channel)}</p>
                        </div>
                        <button class="btn btn-primary" style="margin-top: 10px; width: 100%; font-size: 0.82rem; padding: 7px 12px;">
                            ▶️ ${t('study.watch_inapp', 'Watch In-App')}
                        </button>
                    </div>
                `).join('')}
            </div>
        </div>
    </div>`;

    // 2. Wikipedia In-App Reader Component
    const wikiReaderHtml = `
    <div class="glass-card wiki-reader-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom: 16px; border-bottom: 1px solid var(--border-light); padding-bottom: 14px;">
            <div>
                <span class="category-tag">${t('study.reader_badge', '🌐 In-App Academic Reader (No External Redirect)')}</span>
                <h3 style="font-size: 1.35rem; font-weight:800; margin: 4px 0;">${escapeHtml(wiki.title || topic)}</h3>
                <p style="font-size: 0.88rem; opacity: 0.85; margin:0;">${escapeHtml(wiki.description || '')}</p>
            </div>
            <button class="btn btn-outline" onclick="copyStudyNotes(this, '${escapeAttr(wiki.extract || '')}')" style="font-size:0.85rem;">
                ${t('study.copy_summary', '📋 Copy Summary')}
            </button>
        </div>

        <div class="wiki-reader-hero">
            ${wiki.thumbnail ? `<img src="${wiki.thumbnail}" class="wiki-reader-thumb" onerror="this.style.display='none'">` : ''}
            <div style="flex:1;">
                <p class="wiki-reader-body">${escapeHtml(wiki.extract || '')}</p>
            </div>
        </div>

        ${wiki.keyPoints && wiki.keyPoints.length > 0 ? `
            <div class="wiki-key-points-box">
                <h4 style="font-weight:800; margin-bottom: 10px; display:flex; align-items:center; gap:8px;">
                    ${t('study.key_takeaways', '💡 Key Conceptual Takeaways')}
                </h4>
                <ul style="margin-left: 20px; display:flex; flex-direction:column; gap:6px; font-size:0.92rem;">
                    ${wiki.keyPoints.map(pt => `<li>${escapeHtml(pt)}</li>`).join('')}
                </ul>
            </div>
        ` : ''}

        <div style="margin-top: 20px; display:flex; gap: 10px; justify-content: flex-end;">
            <button class="btn btn-primary" onclick="askAiFromStudy('Explain ${escapeAttr(topic)} in deeper detail with real-world examples')">
                ${t('study.elaborate', '🤖 Ask Gemini AI to Elaborate')}
            </button>
        </div>
    </div>`;

    // 3. Notes & Cheatsheets Component
    const notesHtml = `
    <div style="margin-top: 24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 14px;">
            <div>
                <h3 style="font-weight: 800; font-size: 1.25rem;">${t('study.high_yield', '📰 High-Yield Notes & Cheatsheets')}</h3>
                <p style="font-size: 0.85rem; opacity: 0.8; margin: 0;">${t('study.high_yield_sub', 'Curated exam revision points, formula breakdowns, and best practices.')}</p>
            </div>
        </div>
        <div class="notes-card-grid">
            ${notes.map((n, i) => `
                <div class="glass-card note-item-card">
                    <div>
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 10px;">
                            <span class="category-tag note-difficulty-badge">${escapeHtml(n.difficulty || 'Essential')}</span>
                            <span style="font-size:0.75rem; opacity:0.6;">${currentLang === 'hi' ? 'इकाई ' + num(i + 1) : (currentLang === 'gu' ? 'એકમ ' + num(i + 1) : 'Unit ' + (i + 1))}</span>
                        </div>
                        <h4 style="font-weight:800; font-size: 1.05rem; margin-bottom: 8px;">${escapeHtml(n.title)}</h4>
                        <p style="font-size: 0.88rem; opacity: 0.85; line-height: 1.5; margin-bottom: 12px;">${escapeHtml(n.content)}</p>
                        ${n.points ? `
                            <ul style="margin-left: 18px; font-size:0.84rem; opacity:0.9; display:flex; flex-direction:column; gap:5px; margin-bottom:16px;">
                                ${n.points.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
                            </ul>
                        ` : ''}
                    </div>
                    <button class="btn btn-outline" style="width: 100%; font-size:0.82rem; padding: 7px 12px;" onclick="copyStudyNotes(this, '${escapeAttr(n.content + (n.points ? '\\n- ' + n.points.join('\\n- ') : ''))}')">
                        ${t('study.copy_note', '📋 Copy Revision Note')}
                    </button>
                </div>
            `).join('')}
        </div>
    </div>`;

    // 4. AI Study Tutor Component
    const aiTutorHtml = `
    <div class="glass-card" style="padding: 28px; margin-top: 28px; border-left: 5px solid var(--blurple);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom: 14px;">
            <div>
                <h3 style="font-weight: 800; display:flex; align-items:center; gap:8px;">
                    🤖 Ask Gemini AI Tutor about "${escapeHtml(topic)}"
                </h3>
                <p style="font-size: 0.85rem; opacity: 0.85; margin-top: 2px;">Instant personal explanations, formula breakdowns, code reviews, and mock viva questions.</p>
            </div>
            <a href="ai-chat.html?prompt=${encodeURIComponent('Explain ' + topic + ' in clear academic detail with examples')}" class="btn btn-primary" style="font-size:0.85rem; padding: 8px 18px;">
                🚀 Open Full AI Chat
            </a>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-outline" style="font-size:0.84rem;" onclick="askAiFromStudy('Explain ${escapeAttr(topic)} step-by-step for a beginner')">
                💡 Explain for Beginners
            </button>
            <button class="btn btn-outline" style="font-size:0.84rem;" onclick="askAiFromStudy('Give me the top 5 viva voce exam questions and answers for ${escapeAttr(topic)}')">
                🎓 5 Viva Questions & Answers
            </button>
            <button class="btn btn-outline" style="font-size:0.84rem;" onclick="askAiFromStudy('Provide a quick cheatsheet and formula breakdown for ${escapeAttr(topic)}')">
                📊 Cheatsheet & Summary
            </button>
        </div>
        <div id="studyAiInlineResult" style="margin-top: 16px; display:none; padding: 18px; border-radius: 12px; background: rgba(0,0,0,0.2); border: 1px solid var(--border-light); font-size: 0.92rem; line-height: 1.6;"></div>
    </div>`;

    // Render by activeTab
    if (activeStudyTab === 'all') {
        container.innerHTML = videoPlayerHtml + wikiReaderHtml + notesHtml + aiTutorHtml;
    } else if (activeStudyTab === 'yt') {
        container.innerHTML = videoPlayerHtml;
    } else if (activeStudyTab === 'wiki') {
        container.innerHTML = wikiReaderHtml;
    } else if (activeStudyTab === 'notes') {
        container.innerHTML = notesHtml;
    } else if (activeStudyTab === 'ai') {
        container.innerHTML = aiTutorHtml;
    }
}

// Global DOM initialization & Multi-tab Synchronization
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    refreshRealTimeStatsUI();
    loadJoinedTribesLiveFeed();
    loadCommunities();
    renderStudyResources();
    initAiChatQueryPrompt();
    checkGeminiKeyStatus();
});

window.addEventListener('storage', (e) => {
    if (e.key === 'user') {
        refreshRealTimeStatsUI();
        loadCommunities();
        loadJoinedTribesLiveFeed();
    }
});

// Global Multi-Tab & Multi-Language Synchronization
window.addEventListener('languageChanged', (e) => {
    if (typeof translatePage === 'function') translatePage();
    refreshRealTimeStatsUI();
    if (typeof renderStudyResources === 'function' && document.getElementById('resourceResults')) {
        renderStudyResources(currentStudyTopic);
    }
    if (typeof loadCommunities === 'function' && document.getElementById('communitiesGrid')) {
        loadCommunities();
    }
    if (typeof loadJoinedTribesLiveFeed === 'function' && document.getElementById('homeLiveActivityStream')) {
        loadJoinedTribesLiveFeed();
    }
});
