
/* =========================================
   WILDSphere PROFILE DASHBOARD
========================================= */

const USERS_KEY = "wildsphere_demo_users";
const CURRENT_USER_KEY = "wildsphere_current_user";

// -----------------------------------------
// GET CURRENT USER
// -----------------------------------------

function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
    } catch {
        return null;
    }
}

function getAllUsers() {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
        return [];
    }
}

// -----------------------------------------
// AUTH CHECK
// -----------------------------------------

let currentUser = getCurrentUser();

if (!currentUser) {
    window.location.href = "account.html";
}

// -----------------------------------------
// UPDATE USER DATA
// -----------------------------------------

function refreshUser() {
    const users = getAllUsers();

    const latestUser = users.find(user => user.id === currentUser.id);

    if (latestUser) {
        currentUser = latestUser;
    }
}

// -----------------------------------------
// PROFILE DETAILS
// -----------------------------------------

function renderProfileDetails() {
    const name = currentUser.name || "Wildlife Explorer";
    const email = currentUser.email || "";
    const firstLetter = name.charAt(0).toUpperCase();

    document.getElementById("profileWelcomeName").textContent = name;
    document.getElementById("profileName").textContent = name;
    document.getElementById("profileEmail").textContent = email;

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
// FAVORITE ANIMALS
// -----------------------------------------

function renderFavoriteAnimals() {
    const container = document.getElementById("favoriteAnimals");

    const favorites = currentUser.favorites || [];

    document.getElementById("favoriteCount").textContent =
        favorites.length;

    if (favorites.length === 0) {
        container.innerHTML = `
            <div class="profile-empty-card sm:col-span-2 lg:col-span-3">

                <div class="profile-empty-icon">♡</div>

                <h3 class="text-xl serif mb-3">
                    Your collection is waiting
                </h3>

                <p class="text-sm text-gray-400 leading-7">
                    You haven't added any favourite animals yet.
                    Explore the wildlife collection and build your own list.
                </p>

                <a href="explorer.html" class="btn-primary mt-5 inline-flex">
                    Explore animals →
                </a>

            </div>
        `;

        return;
    }

    container.innerHTML = favorites.map(animal => `
        <article class="profile-collection-card">

            <div class="profile-collection-image-wrap">
                <img
                    src="${animal.image || ""}"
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
        button.addEventListener("click", () => {
            removeFavorite(button.dataset.removeAnimal);
        });
    });
}

// -----------------------------------------
// REMOVE FAVORITE
// -----------------------------------------

function removeFavorite(animalId) {
    const users = getAllUsers();

    const user = users.find(item => item.id === currentUser.id);

    if (!user) return;

    user.favorites = (user.favorites || []).filter(
        animal => String(animal.id) !== String(animalId)
    );

    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    refreshUser();
    renderFavoriteAnimals();
    renderProfileStats();
}

// -----------------------------------------
// SAVED HABITATS
// -----------------------------------------

function renderSavedHabitats() {
    const container = document.getElementById("savedHabitats");

    const habitats = currentUser.savedHabitats || [];

    document.getElementById("habitatCount").textContent =
        habitats.length;

    if (habitats.length === 0) {
        container.innerHTML = `
            <div class="profile-empty-card sm:col-span-2 lg:col-span-3">

                <div class="profile-empty-icon">⌖</div>

                <h3 class="text-xl serif mb-3">
                    Discover your next habitat
                </h3>

                <p class="text-sm text-gray-400 leading-7">
                    Save habitats to revisit ecosystems,
                    their wildlife and conservation stories.
                </p>

                <a href="habitats.html" class="btn-primary mt-5 inline-flex">
                    Explore habitats →
                </a>

            </div>
        `;

        return;
    }

    container.innerHTML = habitats.map(habitat => `
        <article class="profile-collection-card">

            <div class="profile-collection-image-wrap">
                <img
                    src="${habitat.image || ""}"
                    alt="${habitat.name}"
                    class="profile-collection-image"
                    loading="lazy"
                >
            </div>

            <div class="p-5">

                <h3 class="text-xl serif mb-3">
                    ${habitat.name}
                </h3>

                <button
                    class="profile-remove-button"
                    data-remove-habitat="${habitat.id}"
                >
                    Remove saved habitat ×
                </button>

            </div>

        </article>
    `).join("");

    container.querySelectorAll("[data-remove-habitat]").forEach(button => {
        button.addEventListener("click", () => {
            removeSavedHabitat(button.dataset.removeHabitat);
        });
    });
}

// -----------------------------------------
// REMOVE SAVED HABITAT
// -----------------------------------------

function removeSavedHabitat(habitatId) {
    const users = getAllUsers();

    const user = users.find(item => item.id === currentUser.id);

    if (!user) return;

    user.savedHabitats = (user.savedHabitats || []).filter(
        habitat => String(habitat.id) !== String(habitatId)
    );

    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    refreshUser();
    renderSavedHabitats();
    renderProfileStats();
}

// -----------------------------------------
// QUIZ HISTORY
// -----------------------------------------

function renderQuizHistory() {
    const container = document.getElementById("quizHistory");

    const history = currentUser.quizHistory || [];

    document.getElementById("quizCount").textContent =
        history.length;

    if (history.length === 0) {
        container.innerHTML = `
            <div class="profile-empty-card">

                <div class="profile-empty-icon">✦</div>

                <h3 class="text-xl serif mb-3">
                    Your quiz journey starts here
                </h3>

                <p class="text-sm text-gray-400 leading-7">
                    Complete a wildlife quiz to start tracking your knowledge.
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
                    ${history.slice().reverse().map(item => `
                        <tr>
                            <td>
                                ${new Date(item.date).toLocaleDateString("en-IN")}
                            </td>

                            <td>
                                ${item.score}/${item.total}
                            </td>

                            <td>
                                <span class="profile-score-badge">
                                    ${item.percentage}%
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
// PROFILE STATISTICS
// -----------------------------------------

function renderProfileStats() {
    const favorites = currentUser.favorites || [];
    const habitats = currentUser.savedHabitats || [];
    const history = currentUser.quizHistory || [];

    document.getElementById("favoriteCount").textContent =
        favorites.length;

    document.getElementById("habitatCount").textContent =
        habitats.length;

    document.getElementById("quizCount").textContent =
        history.length;

    let average = 0;

    if (history.length > 0) {
        average = Math.round(
            history.reduce((sum, item) => sum + item.percentage, 0)
            / history.length
        );
    }

    document.getElementById("averageScore").textContent =
        `${average}%`;
}

// -----------------------------------------
// LOGOUT
// -----------------------------------------

document.getElementById("logoutButton")
    .addEventListener("click", function() {

        const confirmed = confirm("Are you sure you want to logout?");

        if (!confirmed) return;

        localStorage.removeItem(CURRENT_USER_KEY);

        window.location.href = "account.html";
    });

// -----------------------------------------
// INITIALIZATION
// -----------------------------------------

if (currentUser) {
    refreshUser();

    renderProfileDetails();
    renderFavoriteAnimals();
    renderSavedHabitats();
    renderQuizHistory();
    renderProfileStats();
}

console.log("WildSphere profile initialized.");
