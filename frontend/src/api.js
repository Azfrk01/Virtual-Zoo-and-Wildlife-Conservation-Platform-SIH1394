// WildSphere API Configuration

const API_BASE = (() => {
    if (window.WILDSphere_API_URL) {
        return window.WILDSphere_API_URL.replace(/\/$/, "");
    }

    const host = window.location.hostname;

    // GitHub Codespaces
    if (host.endsWith(".app.github.dev")) {
        const backendHost = host.replace(
            /-\d+\.app\.github\.dev$/,
            "-5065.app.github.dev"
        );
        return `${window.location.protocol}//${backendHost}`;
    }

    // Local development
    if (host === "localhost" || host === "127.0.0.1") {
        return "http://localhost:5065";
    }

    console.warn("WildSphere production API URL has not been configured.");
    return "";
})();

const API = {
    base: API_BASE,

    token() {
        return localStorage.getItem("wildsphere_token");
    },

    user() {
        try {
            return JSON.parse(localStorage.getItem("wildsphere_user"));
        } catch {
            return null;
        }
    },
    saveAuth(data) {
    localStorage.setItem("wildsphere_token", data.token);
    localStorage.setItem("wildsphere_user", JSON.stringify(data.user));
},

    async request(endpoint, options = {}) {
        const headers = {
            "Content-Type": "application/json",
            ...(options.headers || {})
        };

        const token = this.token();

        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }

        const response = await fetch(`${this.base}${endpoint}`, {
            ...options,
            headers
        });

        let result;

        try {
            result = await response.json();
        } catch {
            result = {};
        }

        if (!response.ok) {
            throw new Error(
                result.message || `API error: ${response.status}`
            );
        }

        return result;
    },

    async login(email, password) {
        const result = await this.request("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password })
        });

        localStorage.setItem("wildsphere_token", result.token);
        localStorage.setItem("wildsphere_user", JSON.stringify(result.user));

        return result;
    },

    async register(fullName, email, password) {
        const result = await this.request("/api/auth/register", {
            method: "POST",
            body: JSON.stringify({ fullName, email, password })
        });

        localStorage.setItem("wildsphere_token", result.token);
        localStorage.setItem("wildsphere_user", JSON.stringify(result.user));

        return result;
    },

    logout() {
        localStorage.removeItem("wildsphere_token");
        localStorage.removeItem("wildsphere_user");
        localStorage.removeItem("wildsphere_current_user");
        localStorage.removeItem("wildsphere_demo_users");
    }
    async wildlife(endpoint) { return this.request(endpoint); },
    async inatSearch(query) { return this.wildlife('/api/wildlife/inat-search?q='+encodeURIComponent(query)); },
    async gbifSearch(query) { return this.wildlife('/api/wildlife/gbif-search?q='+encodeURIComponent(query)); },
    async commonsImages(query) { return this.wildlife('/api/wildlife/commons-images?q='+encodeURIComponent(query)); },
    async inatObservations(taxonId) { return this.wildlife('/api/wildlife/inat-observations?taxonId='+encodeURIComponent(taxonId)); },
    async gbifOccurrences(taxonKey) { return this.wildlife('/api/wildlife/gbif-occurrences?taxonKey='+encodeURIComponent(taxonKey)); }

};

    async wildlife(endpoint) { return this.request(endpoint); },
    async inatSearch(query) { return this.wildlife('/api/wildlife/inat-search?q='+encodeURIComponent(query)); },
    async gbifSearch(query) { return this.wildlife('/api/wildlife/gbif-search?q='+encodeURIComponent(query)); },
    async commonsImages(query) { return this.wildlife('/api/wildlife/commons-images?q='+encodeURIComponent(query)); },
    async inatObservations(taxonId) { return this.wildlife('/api/wildlife/inat-observations?taxonId='+encodeURIComponent(taxonId)); },
    async gbifOccurrences(taxonKey) { return this.wildlife('/api/wildlife/gbif-occurrences?taxonKey='+encodeURIComponent(taxonKey)); }
    
console.log("WildSphere API:", API.base);