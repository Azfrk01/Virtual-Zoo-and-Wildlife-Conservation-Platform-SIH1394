(function () {
    const token = localStorage.getItem("wildsphere_token");
    if (!token) return;

    let user = {};
    try {
        user = JSON.parse(localStorage.getItem("wildsphere_user") || "{}");
    } catch {
        user = {};
    }

    const role = String(user.role || user.Role || "").toLowerCase();
    const isAdmin = role === "admin";

    // Change Account link to Profile for logged-in users.
    document.querySelectorAll('a[href="account.html"]').forEach(link => {
        link.href = isAdmin ? "admin-users.html" : "profile.html";
        link.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg"
                 width="22" height="22"
                 viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 stroke-linecap="round"
                 stroke-linejoin="round">
                <circle cx="12" cy="8" r="4"></circle>
                <path d="M5 21v-2a7 7 0 0 1 14 0v2"></path>
            </svg>
        `;
        link.setAttribute("aria-label", "Profile");
        link.setAttribute("title", isAdmin ? "Admin User Management" : "My Profile");
        link.classList.add("profile-icon-link");
    });

    // Admin Dashboard link is visible only to Admin accounts.
    if (isAdmin && !document.querySelector('a[href="admin.html"]')) {
        const nav = document.querySelector("nav .hidden.md\\:flex");

        if (nav) {
            const adminLink = document.createElement("a");
            adminLink.href = "admin.html";
            adminLink.textContent = "Admin Dashboard";
            adminLink.className = "nav-link admin-nav-link";
            nav.appendChild(adminLink);
        }
    }

    const style = document.createElement("style");
    style.textContent = `
        .profile-icon-link {
            display: inline-flex !important;
            align-items: center;
            justify-content: center;
            width: 42px;
            height: 42px;
            min-width: 42px;
            border-radius: 50%;
            padding: 0 !important;
            border: 1px solid rgba(255,255,255,0.2);
            transition: all 0.2s ease;
        }

        .profile-icon-link:hover {
            transform: scale(1.05);
            background: rgba(255,255,255,0.12);
        }

        .profile-icon-link svg {
            display: block;
        }

        .admin-nav-link {
            color: #b7d3a5 !important;
            font-weight: 700;
        }
    `;
    document.head.appendChild(style);
})();
