// =========================================
// WILDSphere ADMIN DASHBOARD
// =========================================

let animals = [];
let editingAnimal = null;

document.getElementById("animalModal").style.display = "none";

const $ = id => document.getElementById(id);

function showMessage(message, type = "success") {
    const box = $("adminMessage");
    box.textContent = message;
    box.className = "mb-5 text-sm " +
        (type === "error" ? "text-red-400" : "text-[#b7d3a5]");

    setTimeout(() => {
        if (box.textContent === message) box.textContent = "";
    }, 5000);
}

function escapeHTML(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// -----------------------------------------
// ADMIN AUTHORIZATION
// -----------------------------------------

async function verifyAdmin() {
    if (!API.token()) {
        window.location.href = "account.html";
        return false;
    }

    try {
        const result = await API.request("/api/auth/me");
        const user = result.user || result.data || API.user();

        if (!user || String(user.role || "").toLowerCase() !== "admin") {
            alert("Access denied. Admin privileges are required.");
            window.location.href = "profile.html";
            return false;
        }

        localStorage.setItem("wildsphere_user", JSON.stringify(user));
        return true;
    } catch (error) {
        alert("Session expired. Please log in again.");
        API.logout();
        window.location.href = "account.html";
        return false;
    }
}

// -----------------------------------------
// LOAD ANIMALS
// -----------------------------------------

async function loadAnimals() {
    $("animalsTable").innerHTML =
        `<tr><td colspan="6" class="text-center py-8 text-gray-400">Loading...</td></tr>`;

    try {
        const result = await API.request("/api/admin/animals");
        animals = result.data || [];
        renderAnimals();
        renderStats();
    } catch (error) {
        $("animalsTable").innerHTML =
            `<tr><td colspan="6" class="text-center py-8 text-red-400">${escapeHTML(error.message)}</td></tr>`;
        showMessage("Could not load animals: " + error.message, "error");
    }
}

// -----------------------------------------
// DASHBOARD STATS
// -----------------------------------------

function renderStats() {
    $("totalAnimals").textContent = animals.length;

    $("featuredAnimals").textContent =
        animals.filter(a => a.isFeatured).length;

    $("extinctAnimals").textContent =
        animals.filter(a => a.isExtinct).length;

    $("animalCategories").textContent =
        new Set(animals.map(a => a.category).filter(Boolean)).size;
}

// -----------------------------------------
// TABLE RENDER
// -----------------------------------------

function renderAnimals() {
    const search = $("animalSearch").value.toLowerCase().trim();

    const filtered = animals.filter(a => {
        const text = [
            a.name, a.scientificName, a.category,
            a.habitat, a.region, a.conservationStatus
        ].join(" ").toLowerCase();

        return text.includes(search);
    });

    if (!filtered.length) {
        $("animalsTable").innerHTML =
            `<tr><td colspan="6" class="text-center py-8 text-gray-400">No animals found.</td></tr>`;
        return;
    }

    $("animalsTable").innerHTML = filtered.map(a => `
        <tr>
            <td>
                <div class="flex items-center gap-3 min-w-[190px]">
                    ${a.imageUrl ? `
                        <img src="${escapeHTML(a.imageUrl)}"
                             alt="${escapeHTML(a.name)}"
                             class="w-12 h-12 rounded-lg object-cover"
                             onerror="this.style.display='none'">
                    ` : ""}
                    <div>
                        <div class="font-semibold">${escapeHTML(a.name)}</div>
                        <div class="text-gray-500 text-xs italic">${escapeHTML(a.scientificName)}</div>
                    </div>
                </div>
            </td>
            <td>${escapeHTML(a.category)}</td>
            <td>${escapeHTML(a.habitat)}</td>
            <td><span class="status-pill">${escapeHTML(a.conservationStatus || "Unknown")}</span></td>
            <td>
                <div class="flex flex-col gap-1">
                    ${a.isFeatured ? '<span class="text-xs text-yellow-300">Featured</span>' : ""}
                    ${a.isExtinct ? '<span class="text-xs text-red-400">Extinct</span>' : ""}
                </div>
            </td>
            <td>
                <div class="flex gap-2">
                    <button class="admin-btn admin-secondary text-xs"
                            onclick="editAnimal('${escapeHTML(a.id)}')">Edit</button>
                    <button class="admin-btn admin-danger text-xs"
                            onclick="deleteAnimal('${escapeHTML(a.id)}')">Delete</button>
                </div>
            </td>
        </tr>
    `).join("");
}

// -----------------------------------------
// MODAL
// -----------------------------------------

function openModal(animal = null) {
    editingAnimal = animal;
    $("animalForm").reset();

    $("animalId").value = animal?.id || "";
    $("modalTitle").textContent = animal ? "Edit Animal" : "Add Animal";
    $("saveAnimalButton").textContent = animal ? "Update Animal" : "Save Animal";

    if (animal) {
        $("animalName").value = animal.name || "";
        $("scientificName").value = animal.scientificName || "";
        $("category").value = animal.category || "";
        $("habitat").value = animal.habitat || "";
        $("region").value = animal.region || "";
        $("diet").value = animal.diet || "";
        $("conservationStatus").value = animal.conservationStatus || "";
        $("imageUrl").value = animal.imageUrl || "";
        $("description").value = animal.description || "";
        $("lifespan").value = animal.lifespan || "";
        $("size").value = animal.size || "";
        $("weight").value = animal.weight || "";
        $("geographicRange").value = animal.geographicRange || "";
        $("behavior").value = animal.behavior || "";
        $("reproduction").value = animal.reproduction || "";
        $("adaptations").value = animal.adaptations || "";
        $("interestingFacts").value = (animal.interestingFacts || []).join("\n");
        $("threats").value = (animal.threats || []).join("\n");
        $("conservationActions").value = (animal.conservationActions || []).join("\n");
        $("isExtinct").checked = !!animal.isExtinct;
        $("isFeatured").checked = !!animal.isFeatured;
    }

    $("animalModal").classList.remove("hidden");
    $("animalModal").style.display = "flex";
}

function closeModal() {
    $("animalModal").classList.add("hidden");
    $("animalModal").style.display = "none";
    editingAnimal = null;
}

function editAnimal(id) {
    const animal = animals.find(a => a.id === id);
    if (animal) openModal(animal);
}

// -----------------------------------------
// FORM SUBMIT - CREATE / UPDATE
// -----------------------------------------

function linesToArray(value) {
    return value.split("\n")
        .map(x => x.trim())
        .filter(Boolean);
}

$("animalForm").addEventListener("submit", async event => {
    event.preventDefault();

    const payload = {
        name: $("animalName").value.trim(),
        scientificName: $("scientificName").value.trim(),
        category: $("category").value.trim(),
        habitat: $("habitat").value.trim(),
        region: $("region").value.trim(),
        diet: $("diet").value.trim(),
        conservationStatus: $("conservationStatus").value.trim(),
        imageUrl: $("imageUrl").value.trim(),
        description: $("description").value.trim(),
        lifespan: $("lifespan").value.trim(),
        size: $("size").value.trim(),
        weight: $("weight").value.trim(),
        geographicRange: $("geographicRange").value.trim(),
        behavior: $("behavior").value.trim(),
        reproduction: $("reproduction").value.trim(),
        adaptations: $("adaptations").value.trim(),
        interestingFacts: linesToArray($("interestingFacts").value),
        threats: linesToArray($("threats").value),
        conservationActions: linesToArray($("conservationActions").value),
        isExtinct: $("isExtinct").checked,
        isFeatured: $("isFeatured").checked
    };

    if (!payload.name) {
        showMessage("Animal name is required.", "error");
        return;
    }

    const button = $("saveAnimalButton");
    button.disabled = true;
    button.textContent = "Saving...";

    try {
        if (editingAnimal) {
            await API.request(`/api/admin/animals/${editingAnimal.id}`, {
                method: "PUT",
                body: JSON.stringify(payload)
            });
            showMessage("Animal updated successfully.");
        } else {
            await API.request("/api/admin/animals", {
                method: "POST",
                body: JSON.stringify(payload)
            });
            showMessage("Animal added successfully.");
        }

        closeModal();
        await loadAnimals();
    } catch (error) {
        showMessage(error.message || "Failed to save animal.", "error");
    } finally {
        button.disabled = false;
        button.textContent = editingAnimal ? "Update Animal" : "Save Animal";
    }
});

// -----------------------------------------
// DELETE
// -----------------------------------------

async function deleteAnimal(id) {
    const animal = animals.find(a => a.id === id);
    if (!animal) return;

    if (!confirm(`Delete ${animal.name}? This will also remove its saved favorites.`)) {
        return;
    }

    try {
        await API.request(`/api/admin/animals/${id}`, {
            method: "DELETE"
        });

        showMessage(`${animal.name} deleted successfully.`);
        await loadAnimals();
    } catch (error) {
        showMessage("Delete failed: " + error.message, "error");
    }
}

// -----------------------------------------
// EVENTS
// -----------------------------------------

$("addAnimalButton").addEventListener("click", () => openModal());

$("animalsShortcut").addEventListener("click", () => {
    $("animalManagementSection").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});
$("closeModal").addEventListener("click", closeModal);
$("cancelForm").addEventListener("click", closeModal);
$("refreshAnimals").addEventListener("click", loadAnimals);
$("animalSearch").addEventListener("input", renderAnimals);

$("animalModal").addEventListener("click", event => {
    if (event.target === $("animalModal")) closeModal();
});

$("adminLogout").addEventListener("click", () => {
    API.logout();
    window.location.href = "account.html";
});

// -----------------------------------------
// INITIALIZE
// -----------------------------------------

(async function initAdmin() {
    const allowed = await verifyAdmin();
    if (allowed) await loadAnimals();
})();
