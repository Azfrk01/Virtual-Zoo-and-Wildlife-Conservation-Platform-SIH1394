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
    const API_BASE = (() => {
        if (window.WILDSphere_API_URL) {
            return window.WILDSphere_API_URL.replace(/\/$/, "");
        }

        if (host.endsWith(".app.github.dev")) {
            const backendHost = host.replace(
                /-\d+\.app\.github\.dev$/,
                "-5065.app.github.dev"
            );
            return window.location.protocol + "//" + backendHost;
        }

        if (host === "localhost" || host === "127.0.0.1") {
            return "http://localhost:5065";
        }

        console.warn("WildSphere production API URL has not been configured.");
        return "";
    })();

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
