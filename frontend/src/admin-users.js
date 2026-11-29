let allUsers = [];

const el = id => document.getElementById(id);

function message(text, error = false) {
    el("message").textContent = text;
    el("message").className = "mb-5 text-sm " + (error ? "text-red-400" : "text-[#b7d3a5]");
}

function esc(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

async function verifyAdmin() {
    if (!API.token()) {
        location.href = "account.html";
        return false;
    }

    try {
        const result = await API.request("/api/auth/me");
        const user = result.user;

        if (String(user?.role || "").toLowerCase() !== "admin") {
            alert("Admin access only.");
            location.href = "profile.html";
            return false;
        }
        return true;
    } catch {
        API.logout();
        location.href = "account.html";
        return false;
    }
}

async function loadUsers() {
    el("userTable").innerHTML = `<tr><td colspan="6" class="text-center py-8 text-gray-400">Loading...</td></tr>`;

    try {
        const result = await API.request("/api/admin/users");
        allUsers = result.data || [];

        el("total").textContent = result.count ?? allUsers.length;
        el("admins").textContent = result.adminCount ?? allUsers.filter(u => u.role === "Admin").length;
        el("users").textContent = result.userCount ?? allUsers.filter(u => u.role === "User").length;
        el("active").textContent = allUsers.filter(u => u.isActive).length;

        renderUsers();
    } catch (error) {
        el("userTable").innerHTML = `<tr><td colspan="6" class="text-center py-8 text-red-400">${esc(error.message)}</td></tr>`;
        message("Failed to load users: " + error.message, true);
    }
}

function renderUsers() {
    const term = el("search").value.trim().toLowerCase();
    const filtered = allUsers.filter(u =>
        `${u.fullName} ${u.email} ${u.role}`.toLowerCase().includes(term)
    );

    if (!filtered.length) {
        el("userTable").innerHTML = `<tr><td colspan="6" class="text-center py-8 text-gray-400">No users found.</td></tr>`;
        return;
    }

    el("userTable").innerHTML = filtered.map(u => {
        const isAdmin = u.role === "Admin";
        const date = u.createdAt ? new Date(u.createdAt).toLocaleDateString("en-IN") : "—";

        return `
        <tr>
            <td class="font-semibold">${esc(u.fullName)}</td>
            <td>${esc(u.email)}</td>
            <td><span class="rounded-full px-3 py-1 text-xs ${isAdmin ? "bg-[#304d35] text-[#b7d3a5]" : "bg-gray-700 text-gray-200"}">${esc(u.role)}</span></td>
            <td><span class="${u.isActive ? "text-green-400" : "text-red-400"}">${u.isActive ? "Active" : "Inactive"}</span></td>
            <td>${esc(date)}</td>
            <td>
                <div class="flex gap-2 flex-wrap">
                    <button class="btn ${isAdmin ? "outline" : "green"}"
                        onclick="changeRole('${esc(u.id)}','${isAdmin ? "User" : "Admin"}')">
                        ${isAdmin ? "Remove Admin" : "Grant Admin"}
                    </button>
                    <button class="btn ${u.isActive ? "red" : "outline"}"
                        onclick="changeStatus('${esc(u.id)}',${!u.isActive})">
                        ${u.isActive ? "Deactivate" : "Activate"}
                    </button>
                </div>
            </td>
        </tr>`;
    }).join("");
}

async function changeRole(id, role) {
    const user = allUsers.find(u => u.id === id);
    if (!user) return;

    const action = role === "Admin" ? "grant Admin privileges to" : "remove Admin privileges from";
    if (!confirm(`Are you sure you want to ${action} ${user.fullName}?`)) return;

    try {
        const result = await API.request(`/api/admin/users/${id}/role`, {
            method: "PUT",
            body: JSON.stringify({ role })
        });
        message(result.message || "Role updated.");
        await loadUsers();
    } catch (error) {
        message(error.message, true);
    }
}

async function changeStatus(id, isActive) {
    const user = allUsers.find(u => u.id === id);
    if (!user) return;

    if (!confirm(`${isActive ? "Activate" : "Deactivate"} ${user.fullName}'s account?`)) return;

    try {
        const result = await API.request(`/api/admin/users/${id}/status`, {
            method: "PUT",
            body: JSON.stringify({ isActive })
        });
        message(result.message || "Account status updated.");
        await loadUsers();
    } catch (error) {
        message(error.message, true);
    }
}

el("search").addEventListener("input", renderUsers);
el("refresh").addEventListener("click", loadUsers);

el("logout").addEventListener("click", () => {
    API.logout();
    location.href = "account.html";
});

(async function init() {
    if (await verifyAdmin()) await loadUsers();
})();
