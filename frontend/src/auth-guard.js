(async function () {
    const token = localStorage.getItem("wildsphere_token");
    const user = localStorage.getItem("wildsphere_user");

    // No login = no website access
    if (!token || !user) {
        window.location.replace("account.html");
        return;
    }

    // Validate the token with the backend
    const host = window.location.hostname;
    const API_BASE = host.includes("-3000.")
        ? "https://" + host.replace("-3000.", "-5065.")
        : "http://localhost:5065";

    try {
        const response = await fetch(API_BASE + "/api/auth/me", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            localStorage.removeItem("wildsphere_token");
            localStorage.removeItem("wildsphere_user");
            localStorage.removeItem("wildsphere_current_user");

            window.location.replace("account.html");
            return;
        }

        document.documentElement.classList.add("authenticated");
    } catch (error) {
        console.error("Authentication verification failed:", error);
        // Do not allow protected pages if authentication cannot be verified.
        window.location.replace("account.html");
    }
})();
