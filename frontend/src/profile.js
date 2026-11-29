// =========================================
// WILDSphere PROFILE - BACKEND CONNECTED
// =========================================

let currentUser = API.user();
let favoriteAnimals = [];
let quizHistory = [];
let savedHabitats = [];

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

        renderProfileDetails();
        renderFavoriteAnimals();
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