console.log("WildSphere account initialized.");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const switchToRegister = document.getElementById("switchToRegister");
const switchToLogin = document.getElementById("switchToLogin");

const loginMessage = document.getElementById("loginMessage");
const registerMessage = document.getElementById("registerMessage");

function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    loginMessage.textContent = "";
    registerMessage.textContent = "";
}

function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    loginMessage.textContent = "";
    registerMessage.textContent = "";
}

function showMessage(element, message, success = false) {
    element.textContent = message;
    element.style.color = success ? "#b7d3a5" : "#fca5a5";
}

function saveSession(data) {
    if (!data || !data.token || !data.user) {
        throw new Error("Authentication response is incomplete.");
    }

    API.saveAuth(data);
}

loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);

switchToRegister.addEventListener("click", showRegister);
switchToLogin.addEventListener("click", showLogin);

// ROLE-BASED REDIRECTION
function redirectAfterLogin(user) {
    const role = String(user?.role || "").toLowerCase();

    if (role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "index.html";
    }
}

// LOGIN
loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const button = loginForm.querySelector('button[type="submit"]');

    button.disabled = true;
    button.textContent = "Signing in...";
    showMessage(loginMessage, "");

    try {
        const result = await API.request("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        saveSession(result);

        showMessage(loginMessage, "Login successful! Redirecting...", true);

        setTimeout(() => {
            redirectAfterLogin(result.user);
        }, 700);

    } catch (error) {
        showMessage(loginMessage, error.message || "Login failed.");
    } finally {
        button.disabled = false;
        button.textContent = "Login →";
    }
});

// REGISTER
registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const fullName = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const button = registerForm.querySelector('button[type="submit"]');

    if (password !== confirmPassword) {
        showMessage(registerMessage, "Passwords do not match.");
        return;
    }

    button.disabled = true;
    button.textContent = "Creating account...";
    showMessage(registerMessage, "");

    try {
        const result = await API.request("/api/auth/register", {
            method: "POST",
            body: JSON.stringify({
                fullName: fullName,
                email: email,
                password: password
            })
        });

        // Registration may return an authentication token directly.
        if (result.token && result.user) {
            saveSession(result);

            showMessage(registerMessage, "Account created! Redirecting...", true);

            setTimeout(() => {
                redirectAfterLogin(result.user);
            }, 700);
        } else {
            showMessage(
                registerMessage,
                "Account created successfully. Please log in.",
                true
            );

            registerForm.reset();
            showLogin();

            document.getElementById("loginEmail").value = email;
        }

    } catch (error) {
        showMessage(registerMessage, error.message || "Registration failed.");
    } finally {
        button.disabled = false;
        button.textContent = "Create account →";
    }
});

// If already logged in, redirect according to role.
if (API.token()) {
    redirectAfterLogin(API.user());
}