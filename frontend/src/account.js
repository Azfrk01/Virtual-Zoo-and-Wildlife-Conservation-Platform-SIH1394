
/* =========================================
   WILDSphere ACCOUNT SYSTEM
   FRONTEND DEMO ONLY
========================================= */

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

// Demo local storage keys

const USERS_KEY = "wildsphere_demo_users";
const CURRENT_USER_KEY = "wildsphere_current_user";

// -----------------------------------------
// STORAGE HELPERS
// -----------------------------------------

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
        return [];
    }
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
    } catch {
        return null;
    }
}

function setCurrentUser(user) {
    const safeUser = {
        id: user.id,
        name: user.name,
        email: user.email
    };

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
}

// -----------------------------------------
// MESSAGE HELPER
// -----------------------------------------

function showMessage(element, message, type) {
    element.textContent = message;
    element.className = `account-message ${type}`;
}

function clearMessages() {
    loginMessage.textContent = "";
    registerMessage.textContent = "";

    loginMessage.className = "account-message";
    registerMessage.className = "account-message";
}

// -----------------------------------------
// FORM SWITCHING
// -----------------------------------------

function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    clearMessages();
}

function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    clearMessages();
}

loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);

document.getElementById("switchToRegister")
    .addEventListener("click", showRegister);

document.getElementById("switchToLogin")
    .addEventListener("click", showLogin);

// -----------------------------------------
// REGISTER
// -----------------------------------------

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("registerName")
        .value.trim();

    const email = document.getElementById("registerEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("registerPassword")
        .value;

    const confirmPassword = document.getElementById("confirmPassword")
        .value;

    if (name.length < 2) {
        showMessage(
            registerMessage,
            "Please enter a valid name.",
            "error"
        );
        return;
    }

    if (password.length < 6) {
        showMessage(
            registerMessage,
            "Password must contain at least 6 characters.",
            "error"
        );
        return;
    }

    if (password !== confirmPassword) {
        showMessage(
            registerMessage,
            "Passwords do not match.",
            "error"
        );
        return;
    }

    const users = getUsers();

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        showMessage(
            registerMessage,
            "This email is already registered. Please login.",
            "error"
        );
        return;
    }

    const newUser = {
        id: crypto.randomUUID(),
        name: name,
        email: email,

        // Demo-only storage. Do not use for production.
        password: password,

        favorites: [],
        savedHabitats: [],
        quizHistory: [],
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    setCurrentUser(newUser);

    showMessage(
        registerMessage,
        "Account created successfully! Opening your profile...",
        "success"
    );

    setTimeout(() => {
        window.location.href = "profile.html";
    }, 800);
});

// -----------------------------------------
// LOGIN
// -----------------------------------------

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("loginPassword")
        .value;

    const users = getUsers();

    const user = users.find(
        item => item.email === email && item.password === password
    );

    if (!user) {
        showMessage(
            loginMessage,
            "Invalid email or password. Please try again.",
            "error"
        );
        return;
    }

    setCurrentUser(user);

    showMessage(
        loginMessage,
        "Login successful! Opening your profile...",
        "success"
    );

    setTimeout(() => {
        window.location.href = "profile.html";
    }, 800);
});

// -----------------------------------------
// IF USER IS ALREADY LOGGED IN
// -----------------------------------------

const currentUser = getCurrentUser();

if (currentUser) {
    showMessage(
        loginMessage,
        `Welcome back, ${currentUser.name}! You are already logged in.`,
        "success"
    );
}

console.log("WildSphere demo account system initialized.");
