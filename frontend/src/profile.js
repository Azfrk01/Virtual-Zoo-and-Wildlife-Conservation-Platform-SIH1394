// =========================================
// WILDSphere PROFILE - BACKEND CONNECTED
// =========================================

let currentUser = API.user();
let favoriteAnimals = [];
let quizHistory = [];
let savedHabitats = [];
let learningProgress = null;

const profileToken = API.token();

// -----------------------------------------
// AUTHENTICATION
// -----------------------------------------

if (!profileToken || !currentUser) {
    window.location.href = "account.html";
}

async function loadProfile() {
    try {
        const me = await API.request("/api/auth/me");
        currentUser = me.user;

        localStorage.setItem(
            "wildsphere_user",
            JSON.stringify(currentUser)
        );

        const favResponse = await API.request("/api/favorites");
        favoriteAnimals = favResponse.data || [];

        const quizResponse = await API.request("/api/learning/results/my");
        quizHistory = quizResponse.data || [];

        const habitatResponse = await API.request("/api/saved-habitats");
        savedHabitats = habitatResponse.data || [];

        try {
            const progressResponse = await API.request("/api/learning/progress");
            learningProgress = progressResponse.data || null;
        } catch (progressError) {
            console.warn("Learning progress is unavailable:", progressError);
        }

        renderProfileDetails();
        renderLearningProgress();
        renderFavoriteAnimals();
        renderRecentlyViewedAnimals();
        renderSavedHabitats();
        renderQuizHistory();
        renderProfileStats();

    } catch (error) {
        console.error("Profile loading error:", error);

        alert("Session expired or profile could not load. Please log in again.");

        API.logout();
        window.location.href = "account.html";
    }
}

// -----------------------------------------
// LEARNING PROGRESS AND ACHIEVEMENTS
// -----------------------------------------
function renderLearningProgress() {
    const p = learningProgress || {};
    const setText = (id, value) => { const node = document.getElementById(id); if (node) node.textContent = value; };
    setText("profileXp", Number(p.totalXp) || 0);
    setText("profileLevel", Number(p.level) || 1);
    setText("profileStreak", Number(p.currentStreak) || 0);
    setText("profileBadges", (p.achievements || []).length);
    const next = document.getElementById("profileNextLevel");
    if (next) next.textContent = (100 - ((Number(p.totalXp) || 0) % 100)) + " XP to next level";
    const labels = { "first-quiz": "First Steps", "quiz-explorer": "Quiz Explorer", "dedicated-naturalist": "Dedicated Naturalist", "perfect-score": "Perfect Score", "three-day-streak": "Three-Day Streak", "week-of-wildlife": "Week of Wildlife", "daily-challenger": "Daily Challenger", "week-of-challenges": "Challenge Regular" };
    const container = document.getElementById("profileAchievementList");
    if (container) {
        const achievements = p.achievements || [];
        container.innerHTML = achievements.length ? achievements.map(key => `<span class="rounded-full border border-emerald-700/40 bg-emerald-900/20 px-4 py-2 text-sm text-[#b7d3a5]">${escapeHTML(labels[key] || key)}</span>`).join("") : '<p class="text-sm text-gray-400">Complete a quiz to unlock your first achievement.</p>';
    }
}
// -----------------------------------------
// PROFILE DETAILS
// -----------------------------------------

function renderProfileDetails() {
    const name = currentUser.fullName || "Wildlife Explorer";
    const email = currentUser.email || "";
    const firstLetter = name.charAt(0).toUpperCase();

    document.getElementById("profileWelcomeName").textContent = name;
    document.getElementById("profileName").textContent = name;
    document.getElementById("profileEmail").textContent = email;
    const nameInput = document.getElementById("newFullName");
    if (nameInput) nameInput.value = name;


    document.getElementById("profileAvatar").textContent = firstLetter;
    document.getElementById("profileCardAvatar").textContent = firstLetter;

    if (currentUser.createdAt) {
        const date = new Date(currentUser.createdAt);

        document.getElementById("profileJoined").textContent =
            "Member since " + date.toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric"
            });
    }
}

// -----------------------------------------
// FAVORITES FROM DATABASE
// -----------------------------------------

function renderFavoriteAnimals() {
    const container = document.getElementById("favoriteAnimals");

    document.getElementById("favoriteCount").textContent =
        favoriteAnimals.length;

    if (!favoriteAnimals.length) {
        container.innerHTML = `
            <div class="profile-empty-card sm:col-span-2 lg:col-span-3">
                <div class="profile-empty-icon">♡</div>

                <h3 class="text-xl serif mb-3">
                    Your collection is waiting
                </h3>

                <p class="text-sm text-gray-400 leading-7">
                    You haven't added any favourite animals yet.
                    Explore wildlife and build your collection.
                </p>

                <a href="explorer.html" class="btn-primary mt-5 inline-flex">
                    Explore animals →
                </a>
            </div>
        `;

        return;
    }

    container.innerHTML = favoriteAnimals.map(animal => `
        <article class="profile-collection-card">
            <div class="profile-collection-image-wrap">
                <img
                    src="${animal.imageUrl || ""}"
                    alt="${animal.name}"
                    class="profile-collection-image"
                    loading="lazy"
                >
            </div>

            <div class="p-5">
                <h3 class="text-xl serif mb-2">
                    ${animal.name}
                </h3>

                <p class="text-sm text-gray-400 mb-4">
                    ${animal.category || "Wildlife"}
                </p>

                <button
                    class="profile-remove-button"
                    data-remove-animal="${animal.id}"
                >
                    Remove from favourites ×
                </button>
            </div>
        </article>
    `).join("");

    container.querySelectorAll("[data-remove-animal]").forEach(button => {
        button.addEventListener("click", async () => {
            await removeFavorite(button.dataset.removeAnimal);
        });
    });
}

// -----------------------------------------
// REMOVE FAVORITE FROM DATABASE
// -----------------------------------------

async function removeFavorite(animalId) {
    try {
        await API.request(`/api/favorites/${animalId}`, {
            method: "DELETE"
        });

        favoriteAnimals = favoriteAnimals.filter(
            animal => animal.id !== animalId
        );

        renderFavoriteAnimals();
        renderProfileStats();

    } catch (error) {
        alert("Unable to remove favorite: " + error.message);
    }
}

function renderRecentlyViewedAnimals() {
    const container = document.getElementById("recentlyViewedAnimals");
    if (!container) return;
    let items = [];
    try {
        const parsed = JSON.parse(localStorage.getItem("wildsphere_recently_viewed") || "[]");
        items = Array.isArray(parsed) ? parsed.filter(item => item && item.id && item.name).slice(0, 8) : [];
    } catch (error) {
        console.warn("Recently viewed history is invalid:", error);
    }
    const clearButton = document.getElementById("clearRecentAnimals");
    if (clearButton) clearButton.disabled = items.length === 0;
    if (!items.length) {
        container.innerHTML = '<div class="profile-empty-card sm:col-span-2 lg:col-span-4"><h3 class="text-xl serif mb-2">No recently viewed species</h3><p class="text-sm text-gray-400">Open an animal profile in Explorer and it will appear here for quick access.</p><a href="explorer.html" class="btn-primary mt-5 inline-flex">Explore animals →</a></div>';
        return;
    }
    container.innerHTML = items.map(item => {
        const name = escapeHTML(item.name);
        const scientific = escapeHTML(item.scientific || "");
        const image = escapeHTML(item.image || "./assets/animals/placeholder.svg");
        const category = escapeHTML(item.category || "Wildlife");
        const status = escapeHTML(item.status || "Status not recorded");
        return '<article class="profile-collection-card">' +
            '<div class="profile-collection-image-wrap"><img src="' + image + '" alt="' + name + '" class="profile-collection-image" loading="lazy" onerror="this.onerror=null;this.src=\'./assets/animals/placeholder.svg\';"></div>' +
            '<div class="p-4"><p class="text-xs text-emerald-400 mb-2">' + category + ' · ' + status + '</p><h3 class="text-lg serif">' + name + '</h3><p class="text-xs italic text-gray-500 mt-1">' + scientific + '</p><a class="btn-outline inline-flex mt-4 !px-3 !py-2 text-xs" href="explorer.html#explorerGrid?animal=' + encodeURIComponent(item.id) + '">View in Explorer →</a></div></article>';
    }).join("");
}
document.getElementById("clearRecentAnimals")?.addEventListener("click", () => {
    localStorage.removeItem("wildsphere_recently_viewed");
    renderRecentlyViewedAnimals();
});

// -----------------------------------------
// SAVED HABITATS
// -----------------------------------------

function renderSavedHabitats() {
    const container = document.getElementById("savedHabitats");
    const count = document.getElementById("habitatCount");

    if (!container || !count) {
        console.error("Profile HTML is missing savedHabitats or habitatCount container.");
        return;
    }

    count.textContent = savedHabitats.length;

    if (savedHabitats.length === 0) {
        container.innerHTML = `
            <div class="profile-empty-card sm:col-span-2 lg:col-span-3">
                <div class="profile-empty-icon">⌖</div>
                <h3 class="text-xl serif mb-3">Discover your next habitat</h3>
                <p class="text-sm text-gray-400 leading-7">
                    You haven't saved any habitats yet. Explore ecosystems
                    and save your favorites to find them here.
                </p>
                <a href="habitats.html" class="btn-primary mt-5 inline-flex">
                    Explore habitats →
                </a>
            </div>
        `;
        return;
    }

    container.innerHTML = savedHabitats.map(habitat => `
        <article class="profile-animal-card">
            <div class="p-5">
                <div class="text-xs uppercase tracking-widest text-emerald-400 mb-2">
                    Saved ecosystem
                </div>
                <h3 class="text-xl serif mb-3">${escapeHTML(habitat.habitatName || "Habitat")}</h3>
                <a href="habitats.html" class="btn-primary inline-flex">
                    Explore habitats →
                </a>
            </div>
        </article>
    `).join("");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[character]));
}

// -----------------------------------------
// QUIZ HISTORY FROM DATABASE
// -----------------------------------------

function renderQuizHistory() {
    const container = document.getElementById("quizHistory");

    document.getElementById("quizCount").textContent =
        quizHistory.length;

    if (!quizHistory.length) {
        container.innerHTML = `
            <div class="profile-empty-card">
                <div class="profile-empty-icon">✦</div>

                <h3 class="text-xl serif mb-3">
                    Your quiz journey starts here
                </h3>

                <p class="text-sm text-gray-400 leading-7">
                    Complete a quiz while logged in to start
                    tracking your knowledge.
                </p>

                <a href="learning.html#quiz" class="btn-primary mt-5 inline-flex">
                    Take a quiz →
                </a>
            </div>
        `;

        return;
    }

    container.innerHTML = `
        <div class="overflow-x-auto">
            <table class="profile-history-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Score</th>
                        <th>Percentage</th>
                    </tr>
                </thead>

                <tbody>
                    ${quizHistory.map(item => `
                        <tr>
                            <td>
                                ${new Date(item.completedAt)
                                    .toLocaleDateString("en-IN")}
                            </td>

                            <td>
                                ${item.correctAnswers}/${item.totalQuestions}
                            </td>

                            <td>
                                <span class="profile-score-badge">
                                    ${Math.round(item.scorePercentage)}%
                                </span>
                            </td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>
        </div>
    `;
}

// -----------------------------------------
// STATISTICS
// -----------------------------------------

function renderProfileStats() {
    document.getElementById("favoriteCount").textContent =
        favoriteAnimals.length;

    document.getElementById("habitatCount").textContent =
        savedHabitats.length;

    document.getElementById("quizCount").textContent =
        quizHistory.length;

    const average = quizHistory.length
        ? Math.round(
            quizHistory.reduce(
                (sum, item) => sum + item.scorePercentage,
                0
            ) / quizHistory.length
        )
        : 0;

    document.getElementById("averageScore").textContent = `${average}%`;
}


// -----------------------------------------
// UPDATE PROFILE NAME
// -----------------------------------------

document.getElementById("changeNameForm")
    .addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("newFullName").value.trim();
        const message = document.getElementById("nameUpdateMessage");

        if (!name) {
            message.textContent = "Please enter your name.";
            message.className = "text-sm text-red-400";
            return;
        }

        try {
            const response = await API.request("/api/auth/profile", {
                method: "PUT",
                body: JSON.stringify({ fullName: name })
            });

            currentUser = response.user;
            localStorage.setItem("wildsphere_user", JSON.stringify(currentUser));

            renderProfileDetails();

            message.textContent = "Name updated successfully.";
            message.className = "text-sm text-green-400";

        } catch (error) {
            message.textContent = error.message || "Could not update name.";
            message.className = "text-sm text-red-400";
        }
    });

// -----------------------------------------
// CHANGE PASSWORD
// -----------------------------------------

document.getElementById("changePasswordForm")
    .addEventListener("submit", async (event) => {
        event.preventDefault();

        const currentPassword = document.getElementById("currentPassword").value;
        const newPassword = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmNewPassword").value;
        const message = document.getElementById("passwordUpdateMessage");

        if (newPassword.length < 8) {
            message.textContent = "New password must contain at least 8 characters.";
            message.className = "text-sm text-red-400";
            return;
        }

        if (newPassword !== confirmPassword) {
            message.textContent = "New passwords do not match.";
            message.className = "text-sm text-red-400";
            return;
        }

        try {
            await API.request("/api/auth/change-password", {
                method: "PUT",
                body: JSON.stringify({
                    currentPassword: currentPassword,
                    newPassword: newPassword
                })
            });

            message.textContent = "Password changed. Logging you out...";
            message.className = "text-sm text-green-400";

            setTimeout(() => {
                API.logout();
                window.location.replace("account.html");
            }, 1200);

        } catch (error) {
            message.textContent = error.message || "Could not change password.";
            message.className = "text-sm text-red-400";
        }
    });

// -----------------------------------------
// LOGOUT
// -----------------------------------------

document.getElementById("logoutButton")
    .addEventListener("click", () => {
        if (!confirm("Are you sure you want to logout?")) return;

        API.logout();
        window.location.href = "account.html";
    });

// -----------------------------------------
// INITIALIZATION
// -----------------------------------------

if (profileToken && currentUser) {
    loadProfile();
}

console.log("WildSphere profile initialized with MongoDB API.");