
let species = [];


async function loadSpecies() {
    const dayPanel = document.getElementById("animalOfDayContent");
    grid.innerHTML = '<p class="text-gray-400 text-center py-12">Loading wildlife records from the database…</p>';
    if (dayPanel) dayPanel.innerHTML = '<p class="text-gray-400">Selecting today’s wildlife discovery…</p>';

    try {
        const result = await API.request("/api/animals?page=1&pageSize=100&sortBy=name");
        const records = Array.isArray(result.data) ? result.data : [];
        if (!records.length) throw new Error("The animal catalogue returned no species records.");

        species = records.map(animal => ({
            id: animal.id,
            name: animal.name || "Unknown species",
            scientific: animal.scientificName || "Scientific name unavailable",
            category: animal.category || "Other",
            habitat: animal.habitat || "Unknown habitat",
            region: animal.region || "",
            status: animal.conservationStatus || "Status unknown",
            diet: animal.diet || "",
            lifespan: animal.lifespan || "",
            size: animal.size || "",
            weight: animal.weight || "",
            geographicRange: animal.geographicRange || "",
            behavior: animal.behavior || "",
            reproduction: animal.reproduction || "",
            adaptations: animal.adaptations || "",
            tag: animal.diet || "Wildlife species",
            image: animal.imageUrl || "./assets/animals/placeholder.svg",
            description: animal.description || "Information about this species is being updated.",
            fact: Array.isArray(animal.interestingFacts) && animal.interestingFacts.length
                ? animal.interestingFacts[0]
                : "Explore this species to learn more about its role in nature.",
            threats: animal.threats || [],
            conservationActions: animal.conservationActions || [],
            isExtinct: animal.isExtinct || false
        }));

        populateDynamicFilters();
        try { await loadFavorites(); } catch (favoriteError) {
            console.warn("Favorites unavailable; continuing Explorer without them.", favoriteError);
            state.favorites = [];
        }
        render();
        renderAnimalOfTheDay();
        renderSpeciesComparison();
        updateComparisonTray();
    } catch (error) {
        console.error("Failed to load animals from API:", error);
        species = [];
        grid.innerHTML = "";
        emptyState.classList.remove("hidden");
        emptyState.innerHTML = '<h2 class="text-2xl serif mb-3">Wildlife catalogue unavailable</h2><p class="text-gray-400 mb-5">The species list could not be loaded. Check your connection and try again.</p><button id="retrySpeciesLoad" class="btn-primary" type="button">Retry loading species</button>';
        document.getElementById("retrySpeciesLoad")?.addEventListener("click", loadSpecies);
        if (dayPanel) dayPanel.innerHTML = '<div class="rounded-2xl border border-white/10 bg-white/[.03] p-5"><p class="text-amber-200 font-medium">Today’s discovery is temporarily unavailable.</p><p class="text-sm text-gray-400 mt-2">The daily feature needs the animal catalogue. Retry after the catalogue connection is restored.</p><button id="retryAnimalDay" type="button" class="btn-outline mt-4">Retry</button></div>';
        document.getElementById("retryAnimalDay")?.addEventListener("click", loadSpecies);
        document.getElementById("totalAnimals").textContent = "—";
        document.getElementById("visibleAnimals").textContent = "0";
        document.getElementById("favoriteCount").textContent = state.favorites.length;
        document.getElementById("resultText").textContent = "Unable to load species";
        pagination.innerHTML = "";
    }
}

// ------------------------------
// APPLICATION STATE
// ------------------------------

const state = {
    search: "",
    category: "All",
    habitat: "All",
    region: "All",
    diet: "All",
    status: "All",
    sort: "default",
    favoritesOnly: false,
    page: 1,
    perPage: 9,
    favorites: [],
    comparisonIds: []
};

// ------------------------------
// DOM ELEMENTS
// ------------------------------

const grid = document.getElementById("explorerGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const habitatFilter = document.getElementById("habitatFilter");
const regionFilter = document.getElementById("regionFilter");
const dietFilter = document.getElementById("dietFilter");
const statusFilter = document.getElementById("statusFilter");
const sortFilter = document.getElementById("sortFilter");
const favoritesToggle = document.getElementById("favoritesToggle");
const pagination = document.getElementById("pagination");
const emptyState = document.getElementById("emptyState");

// ------------------------------
// FILTERING & SORTING
// ------------------------------

function populateDynamicFilters() {
    const populate = (select, values, allLabel) => {
        if (!select) return;
        select.replaceChildren(new Option(allLabel, "All"));
        [...new Set(values.map(value => String(value || "").trim()).filter(Boolean))]
            .sort((a, b) => a.localeCompare(b))
            .forEach(value => select.add(new Option(value, value)));
    };

    populate(regionFilter, species.map(animal => animal.region), "All regions");
    populate(dietFilter, species.map(animal => animal.diet), "All diets");
}

function getFilteredSpecies() {
    let result = species.filter(animal => {
        const term = state.search.toLowerCase();

        const matchesSearch =
            animal.name.toLowerCase().includes(term) ||
            animal.scientific.toLowerCase().includes(term) ||
            animal.description.toLowerCase().includes(term) ||
            animal.diet.toLowerCase().includes(term) ||
            animal.tag.toLowerCase().includes(term);

        const matchesCategory =
            state.category === "All" || animal.category === state.category;

        const matchesHabitat =
            state.habitat === "All" || animal.habitat === state.habitat;

        const matchesRegion =
            state.region === "All" || animal.region.toLowerCase() === state.region.toLowerCase();

        const matchesDiet =
            state.diet === "All" || animal.diet.toLowerCase() === state.diet.toLowerCase();

        const matchesStatus =
            state.status === "All" || animal.status === state.status;

        const matchesFavorite =
            !state.favoritesOnly || state.favorites.includes(animal.id);

        return matchesSearch && matchesCategory &&
            matchesHabitat && matchesRegion && matchesDiet &&
            matchesStatus && matchesFavorite;
    });

    if (state.sort === "az") {
        result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (state.sort === "za") {
        result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
}

// ------------------------------
// CARD RENDERING
// ------------------------------

function getStatusClass(status) {
    const map = {
        "Least Concern": "LC",
        "Near Threatened": "NT",
        "Vulnerable": "VU",
        "Endangered": "EN",
        "Critically Endangered": "CR"
    };

    return map[status] || "";
}

function renderCard(animal) {
    const isFavorite = state.favorites.includes(animal.id);

    return `
        <article class="explorer-card">
            <div class="relative overflow-hidden">
                <img
                    class="explorer-card-image"
                    src="${animal.image}"
                    alt="${animal.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='./assets/animals/placeholder.svg';"
                >

                <span class="absolute top-4 left-4 status-pill status-${getStatusClass(animal.status)}">
                    ${animal.status}
                </span>

                <button
                    class="favorite-button ${isFavorite ? "is-favorite" : ""} absolute top-4 right-4"
                    data-favorite="${animal.id}"
                    aria-label="Toggle favorite"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>
            </div>

            <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                    <span class="eyebrow !tracking-widest">${animal.category}</span>
                    <span class="text-xs text-gray-500">${animal.tag}</span>
                </div>

                <h3 class="text-2xl serif mb-1">${animal.name}</h3>
                <p class="text-sm italic text-gray-500 mb-4">${animal.scientific}</p>

                <p class="text-gray-400 text-sm leading-6 mb-5">
                    ${animal.description.substring(0, 110)}...
                </p>

                <div class="flex justify-between items-center border-t border-white/5 pt-4">
                    <div>
                        <p class="text-xs text-gray-500">Habitat</p>
                        <p class="text-sm text-gray-300">${animal.habitat}</p>
                    </div>
                    <button
                        class="compare-button btn-outline !py-2 !px-3 !text-xs mr-2"
                        data-compare="${animal.id}"
                        aria-pressed="${state.comparisonIds.includes(animal.id)}"
                    >${state.comparisonIds.includes(animal.id) ? "✓ Selected" : "Compare"}</button>

                    <button
                        class="details-button btn-outline !py-2 !px-4 !text-sm"
                        data-detail="${animal.id}"
                    >
                        Details ↗
                    </button>
                </div>
            </div>
        </article>
    `;
}

// ------------------------------
// PAGINATION
// ------------------------------

function renderPagination(totalPages) {
    pagination.innerHTML = "";

    if (totalPages <= 1) return;

    const previous = document.createElement("button");
    previous.className = "pagination-btn";
    previous.textContent = "←";
    previous.disabled = state.page === 1;
    previous.onclick = () => {
        if (state.page > 1) {
            state.page--;
            render();
        }
    };
    pagination.appendChild(previous);

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement("button");
        button.className = `pagination-btn ${state.page === i ? "active" : ""}`;
        button.textContent = i;
        button.onclick = () => {
            state.page = i;
            render();
        };
        pagination.appendChild(button);
    }

    const next = document.createElement("button");
    next.className = "pagination-btn";
    next.textContent = "→";
    next.disabled = state.page === totalPages;
    next.onclick = () => {
        if (state.page < totalPages) {
            state.page++;
            render();
        }
    };
    pagination.appendChild(next);
}

// ------------------------------
// MAIN RENDER
// ------------------------------

function render() {
    const filtered = getFilteredSpecies();

    const totalPages = Math.max(
        1,
        Math.ceil(filtered.length / state.perPage)
    );

    if (state.page > totalPages) {
        state.page = totalPages;
    }

    const start = (state.page - 1) * state.perPage;
    const currentPageItems = filtered.slice(start, start + state.perPage);

    grid.innerHTML = currentPageItems.map(renderCard).join("");

    document.getElementById("totalAnimals").textContent = species.length;
    document.getElementById("visibleAnimals").textContent = filtered.length;
    document.getElementById("favoriteCount").textContent = state.favorites.length;

    document.getElementById("resultText").textContent =
        `Showing ${filtered.length === 0 ? 0 : start + 1}–${Math.min(start + state.perPage, filtered.length)} of ${filtered.length} species`;

    emptyState.classList.toggle("hidden", filtered.length > 0);
    grid.classList.toggle("hidden", filtered.length === 0);

    renderPagination(totalPages);

    document.querySelectorAll("[data-detail]").forEach(button => {
        button.addEventListener("click", () => {
            openDetails(button.dataset.detail);
        });
    });

    document.querySelectorAll("[data-compare]").forEach(button => {
        button.addEventListener("click", () => toggleComparison(button.dataset.compare));
    });

    document.querySelectorAll("[data-favorite]").forEach(button => {
        button.addEventListener("click", () => {
            toggleFavorite(button.dataset.favorite);
        });
    });
}

// ------------------------------

// GBIF TAXONOMY TREE
let taxonomyRequestId = 0;

async function loadTaxonomy(animal) {
    const container = document.getElementById("taxonomyTree");
    if (!container) return;
    const requestId = ++taxonomyRequestId;
    container.innerHTML = '<p class="text-gray-500">Looking up scientific classification...</p>';
    try {
        const result = await API.gbifSearch(animal.scientific);
        if (requestId !== taxonomyRequestId || state.currentDetail !== animal.id) return;
        const matchType = String(result.matchType || "").toUpperCase();
        const confidence = Number(result.confidence || 0);
        if (!result.scientificName || !(matchType === "EXACT" || confidence >= 90)) {
            container.innerHTML = '<p class="text-amber-300">No sufficiently confident GBIF taxonomy match was found for this scientific name.</p>';
            return;
        }
        const levels = [
            ["Kingdom", result.kingdom],
            ["Phylum", result.phylum],
            ["Class", result.class],
            ["Order", result.order],
            ["Family", result.family],
            ["Genus", result.genus],
            ["Species", result.species || result.canonicalName || result.scientificName]
        ].filter(([, value]) => value && String(value).trim());
        if (!levels.length) {
            container.innerHTML = '<p class="text-gray-500">GBIF matched the name but did not return a classification hierarchy.</p>';
            return;
        }
        container.innerHTML = `
            <ol class="space-y-2">
                ${levels.map(([rank, value], index) => `
                    <li class="flex items-center gap-3" style="padding-left:${index * 12}px">
                        <span class="text-[#a5c89b]">↳</span>
                        <span class="text-gray-500 w-20 shrink-0">${escapeExplorerHTML(rank)}</span>
                        <span class="font-medium">${escapeExplorerHTML(value)}</span>
                    </li>`).join("")}
            </ol>
            <div class="mt-3 text-xs text-gray-500">GBIF match: ${escapeExplorerHTML(matchType)} · Confidence: ${confidence}/100 · <a class="underline text-[#a5c89b]" href="https://www.gbif.org/species/${encodeURIComponent(result.usageKey)}" target="_blank" rel="noopener noreferrer">View GBIF record</a></div>`;
    } catch (error) {
        if (requestId !== taxonomyRequestId || state.currentDetail !== animal.id) return;
        console.error("Taxonomy lookup failed:", error);
        container.innerHTML = '<p class="text-gray-500">Taxonomy service is temporarily unavailable. Try opening this animal again later.</p>';
    }
}



 // GBIF DISTRIBUTION MAP — recorded coordinate observations only
let distributionMapRequestId = 0;
let distributionMapInstance = null;

async function loadDistributionMap(animal) {
    const status = document.getElementById("distributionMapStatus");
    const mapElement = document.getElementById("distributionMap");
    const sourceLink = document.getElementById("distributionMapSource");
    if (!status || !mapElement) return;

    const requestId = ++distributionMapRequestId;
    if (distributionMapInstance) {
        distributionMapInstance.remove();
        distributionMapInstance = null;
    }
    status.textContent = "Finding a confident GBIF species match...";
    mapElement.innerHTML = "";

    try {
        const match = await API.gbifSearch(animal.scientific);
        if (requestId !== distributionMapRequestId || state.currentDetail !== animal.id) return;
        const matchType = String(match.matchType || "").toUpperCase();
        const confidence = Number(match.confidence || 0);
        const taxonKey = Number(match.usageKey || 0);

        if (!taxonKey || !(matchType === "EXACT" || confidence >= 90)) {
            status.textContent = "A sufficiently confident GBIF species match was not found. The map was not generated.";
            mapElement.innerHTML = '<p class="p-4 text-sm text-gray-400">No verified taxon key available.</p>';
            return;
        }

        const data = await API.gbifOccurrences(taxonKey);
        if (requestId !== distributionMapRequestId || state.currentDetail !== animal.id) return;

        const records = Array.isArray(data.results) ? data.results : [];
        const points = records.filter(record => {
            const lat = Number(record.decimalLatitude);
            const lng = Number(record.decimalLongitude);
            return Number.isFinite(lat) && Number.isFinite(lng) &&
                lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
        });

        if (sourceLink) {
            sourceLink.href = "https://www.gbif.org/occurrence/search?taxon_key=" + encodeURIComponent(taxonKey);
        }

        if (!points.length) {
            status.textContent = "GBIF returned no coordinate-bearing records in the current sample.";
            mapElement.innerHTML = '<p class="p-4 text-sm text-gray-400">No mappable observations were returned. This does not mean the species is absent from an area.</p>';
            return;
        }

        if (!window.L || typeof window.L.map !== "function") {
            status.textContent = "The map library could not load. Open the GBIF source link to inspect the records.";
            return;
        }

        status.textContent = `Showing ${points.length} georeferenced records from the returned sample of ${Number(data.count || points.length).toLocaleString()} GBIF records. This is not a complete species range map.`;
        distributionMapInstance = L.map(mapElement, { scrollWheelZoom: false }).setView([20, 0], 2);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 18,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>'
        }).addTo(distributionMapInstance);

        const bounds = [];
        points.forEach(record => {
            const lat = Number(record.decimalLatitude);
            const lng = Number(record.decimalLongitude);
            const marker = L.circleMarker([lat, lng], {
                radius: 6,
                color: "#d6e9c7",
                weight: 1,
                fillColor: "#6e9a68",
                fillOpacity: 0.8
            }).addTo(distributionMapInstance);
            const country = record.country || record.countryCode || "Country not recorded";
            const date = record.eventDate ? String(record.eventDate).slice(0, 10) : "Date not recorded";
            const basis = record.basisOfRecord || "Record type not recorded";
            const occurrenceUrl = record.key
                ? "https://www.gbif.org/occurrence/" + encodeURIComponent(record.key)
                : "https://www.gbif.org/occurrence/search?taxon_key=" + encodeURIComponent(taxonKey);
            marker.bindPopup(
                `<div><strong>${escapeExplorerHTML(country)}</strong><br><span>${escapeExplorerHTML(date)}</span><br><span>${escapeExplorerHTML(basis)}</span><br><a href="${occurrenceUrl}" target="_blank" rel="noopener noreferrer">Open GBIF record</a></div>`
            );
            bounds.push([lat, lng]);
        });

        if (bounds.length === 1) distributionMapInstance.setView(bounds[0], 5);
        else distributionMapInstance.fitBounds(bounds, { padding: [24, 24], maxZoom: 5 });
        requestAnimationFrame(() => {
            if (requestId === distributionMapRequestId && distributionMapInstance) {
                distributionMapInstance.invalidateSize();
            }
        });
    } catch (error) {
        if (requestId !== distributionMapRequestId || state.currentDetail !== animal.id) return;
        console.error("GBIF distribution map failed:", error);
        status.textContent = "Distribution records are temporarily unavailable. Try opening this animal again later.";
        mapElement.innerHTML = '<p class="p-4 text-sm text-gray-400">Map data could not be loaded.</p>';
    }
}

 // IUCN POPULATION TREND TRACKER
let populationTrendRequestId = 0;

async function loadPopulationTrend(animal) {
    const container = document.getElementById("populationTrendPanel");
    if (!container) return;
    const requestId = ++populationTrendRequestId;
    container.innerHTML = '<p class="text-gray-500">Checking the latest IUCN assessment...</p>';
    try {
        const result = await API.populationTrend(animal.scientific);
        if (requestId !== populationTrendRequestId || state.currentDetail !== animal.id) return;
        if (!result.available) {
            container.innerHTML = `<p class="text-amber-300">${escapeExplorerHTML(result.message || "No IUCN assessment is available for this species.")}</p>`;
            return;
        }
        const trend = String(result.populationTrend || "Unknown / not recorded");
        const normalized = trend.toLowerCase();
        const trendClass = normalized.includes("decreas") ? "text-rose-300"
            : normalized.includes("increas") ? "text-emerald-300"
            : normalized.includes("stable") ? "text-sky-300" : "text-amber-200";
        const history = Array.isArray(result.assessmentHistory) ? result.assessmentHistory : [];
        const latest = result.latestAssessment || {};
        const renderIucnItems = (items, emptyText) => Array.isArray(items) && items.length
            ? `<ul class="space-y-2">${items.map(item => `<li class="rounded-lg bg-white/5 px-3 py-2"><span class="text-gray-200">${escapeExplorerHTML(item.name || "Description not provided")}</span>${item.code ? ` <span class="text-xs text-gray-500">(${escapeExplorerHTML(item.code)})</span>` : ""}</li>`).join("")}</ul>`
            : `<p class="text-gray-500">${escapeExplorerHTML(emptyText)}</p>`;
        container.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div><p class="text-xs text-gray-500 mb-1">Reported population trend</p><p class="text-2xl font-semibold ${trendClass}">${escapeExplorerHTML(trend)}</p></div>
                <span class="text-xs rounded-full bg-white/5 px-3 py-2 text-gray-300">${escapeExplorerHTML(latest.scope || "Assessment")} assessment</span>
            </div>
            <div class="grid grid-cols-2 gap-3 mb-4">
                <div class="rounded-lg bg-white/5 p-3"><p class="text-xs text-gray-500">IUCN category</p><p class="mt-1">${escapeExplorerHTML(latest.category || "Not recorded")}</p></div>
                <div class="rounded-lg bg-white/5 p-3"><p class="text-xs text-gray-500">Assessment date</p><p class="mt-1">${escapeExplorerHTML(latest.date ? new Date(latest.date).toLocaleDateString() : "Not recorded")}</p><p class="text-xs text-gray-500 mt-1">Published: ${escapeExplorerHTML(latest.year || "Year not recorded")}</p></div>
            </div>
            <p class="text-xs uppercase tracking-wider text-gray-500 mb-2">Assessment history</p>
            ${history.length ? `<ol class="space-y-2">${history.map(item => `
                <li class="border-l-2 border-[#a5c89b]/40 pl-3 py-1">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span><strong class="text-gray-200">Published ${escapeExplorerHTML(item.year || "year unavailable")}</strong><span class="text-gray-500"> · ${escapeExplorerHTML(item.scope || "Assessment")}</span></span>
                        <span class="text-gray-300">${escapeExplorerHTML(item.populationTrend || "Not recorded")}</span>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">Assessment date: ${escapeExplorerHTML(item.date ? new Date(item.date).toLocaleDateString() : "Not recorded")} · Assessment ID: ${escapeExplorerHTML(item.id || "Unavailable")}</p>
                </li>`).join("")}</ol>` : '<p class="text-gray-500">No assessment history was returned.</p>'}
            <p class="text-xs text-gray-500 mt-4">${escapeExplorerHTML(result.note || "Assessment data is not a live census.")}</p>
            <a class="inline-block mt-3 text-xs underline text-[#a5c89b]" href="${escapeExplorerHTML(latest.url || result.sourceUrl || "https://www.iucnredlist.org/")}" target="_blank" rel="noopener noreferrer">View IUCN assessment ↗</a>
            <div class="mt-5 border-t border-white/10 pt-4">
                <p class="text-xs uppercase tracking-wider text-gray-500 mb-2">Documented threats</p>
                ${result.assessmentDetailsAvailable ? renderIucnItems(result.threats, "No threat details were recorded in this assessment.") : '<p class="text-gray-500">Threat details are unavailable for this assessment.</p>'}
            </div>
            <div class="mt-4">
                <p class="text-xs uppercase tracking-wider text-gray-500 mb-2">Conservation actions</p>
                ${result.assessmentDetailsAvailable ? renderIucnItems(result.conservationActions, "No conservation actions were recorded in this assessment.") : '<p class="text-gray-500">Conservation action details are unavailable for this assessment.</p>'}
            </div>
            <p class="text-[11px] text-gray-600 mt-3">Source: IUCN Red List of Threatened Species API v4</p>`;
    } catch (error) {
        if (requestId !== populationTrendRequestId || state.currentDetail !== animal.id) return;
        console.error("IUCN population trend lookup failed:", error);
        const message = error.message || "IUCN population data is unavailable.";
        container.innerHTML = `<p class="text-amber-300">${escapeExplorerHTML(message)}</p><p class="text-xs text-gray-500 mt-2">The backend needs an IUCN API token configured as IUCN:ApiKey. No GBIF occurrence count is used as a population estimate.</p>`;
    }
}

// ANIMAL OF THE DAY + RELATED SPECIES

function escapeExplorerHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
}

function renderAnimalOfTheDay() {
    const container = document.getElementById("animalOfDayContent");
    if (!container) return;

    const availableSpecies = species.filter(animal => animal && animal.id && animal.name);
    if (!availableSpecies.length) {
        container.innerHTML = `
            <div class="animal-day-empty" role="status">
                <p class="font-semibold text-amber-200">Today's discovery could not be selected.</p>
                <p class="text-sm text-gray-400 mt-2">The catalogue has not returned any usable animal profiles yet.</p>
                <button id="retryAnimalDay" type="button" class="btn-outline mt-4">Retry catalogue</button>
            </div>`;
        container.querySelector("#retryAnimalDay")?.addEventListener("click", loadSpecies);
        return;
    }

    // Stable daily selection: sort by ID first so database ordering changes
    // do not cause the featured animal to jump during the same day.
    const stableSpecies = [...availableSpecies].sort((a, b) =>
        String(a.id).localeCompare(String(b.id)));
    const now = new Date();
    const dateKey = now.getUTCFullYear() * 1000 +
        Math.floor((Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) -
        Date.UTC(now.getUTCFullYear(), 0, 1)) / 86400000);
    const index = dateKey % stableSpecies.length;
    const animal = stableSpecies[index];

    container.innerHTML = `
        <img src="${escapeExplorerHTML(animal.image)}" alt="${escapeExplorerHTML(animal.name)}"
             class="w-full h-56 md:h-64 object-cover rounded-2xl" loading="lazy"
             onerror="this.onerror=null;this.src='./assets/animals/placeholder.svg';">
        <div>
            <p class="text-xs uppercase tracking-widest text-[#a5c89b] mb-2">Today's featured species · ${escapeExplorerHTML(animal.category)} · ${escapeExplorerHTML(animal.status)}</p>
            <h3 class="text-3xl serif mb-1">${escapeExplorerHTML(animal.name)}</h3>
            <p class="italic text-gray-400 mb-4">${escapeExplorerHTML(animal.scientific)}</p>
            <p class="text-gray-300 leading-7 mb-5">${escapeExplorerHTML(animal.description)}</p>
            <div class="flex flex-wrap gap-3 text-sm text-gray-400 mb-5">
                <span>Habitat: ${escapeExplorerHTML(animal.habitat)}</span>
                <span>Diet: ${escapeExplorerHTML(animal.diet || "Not recorded")}</span>
            </div>
            <button class="btn-primary" type="button" data-detail="${escapeExplorerHTML(animal.id)}">Explore this species ↗</button>
        </div>`;
    container.querySelector("[data-detail]")?.addEventListener("click", () => openDetails(animal.id));
}

function getRelatedSpecies(animal) {
    return species.filter(candidate => candidate.id !== animal.id).map(candidate => {
        let score = 0;
        if (animal.habitat && candidate.habitat.toLowerCase() === animal.habitat.toLowerCase()) score += 3;
        if (animal.diet && candidate.diet.toLowerCase() === animal.diet.toLowerCase()) score += 2;
        if (animal.category && candidate.category.toLowerCase() === animal.category.toLowerCase()) score += 1;
        return { candidate, score };
    }).filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score || a.candidate.name.localeCompare(b.candidate.name))
      .slice(0, 3).map(item => item.candidate);
}

function renderRelatedSpecies(animal) {
    const container = document.getElementById("relatedSpeciesList");
    if (!container) return;
    const related = getRelatedSpecies(animal);
    if (!related.length) {
        container.innerHTML = '<p class="text-sm text-gray-500">No related species are recorded in the current catalogue.</p>';
        return;
    }
    container.innerHTML = related.map(item => `
        <button type="button" data-related-id="${escapeExplorerHTML(item.id)}"
                class="text-left bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 transition">
            <img src="${escapeExplorerHTML(item.image)}" alt="" class="w-full h-20 object-cover rounded-lg mb-2"
                 loading="lazy" onerror="this.onerror=null;this.src='./assets/animals/placeholder.svg';">
            <span class="block text-sm font-semibold">${escapeExplorerHTML(item.name)}</span>
            <span class="block text-xs text-gray-500 mt-1">${escapeExplorerHTML(item.habitat)}</span>
        </button>`).join("");
    container.querySelectorAll("[data-related-id]").forEach(button => {
        button.addEventListener("click", () => openDetails(button.dataset.relatedId));
    });
}

/* SPECIES COMPARISON */
function escapeComparisonText(value) {
    const text = value == null || String(value).trim() === "" ? "Not recorded in the WildSphere catalogue" : String(value);
    return text.replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
}

function toggleComparison(id) {
    const selected = state.comparisonIds;
    if (selected.includes(id)) {
        state.comparisonIds = selected.filter(item => item !== id);
    } else {
        if (selected.length >= 3) {
            alert("You can compare up to three species at a time.");
            return;
        }
        state.comparisonIds = [...selected, id];
    }
    render();
    renderSpeciesComparison();
    updateComparisonTray();
    if (state.comparisonIds.length >= 2) {
        const panel = document.getElementById("speciesComparison");
        panel?.classList.remove("hidden");
        panel?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function updateComparisonTray() {
    const tray = document.getElementById("compareTray");
    const count = document.getElementById("compareTrayCount");
    const hint = document.getElementById("compareTrayHint");
    if (!tray) return;
    const total = state.comparisonIds.length;
    tray.classList.toggle("hidden", total === 0);
    if (count) count.textContent = total === 1 ? "1 species selected" : `${total} species selected`;
    if (hint) hint.textContent = total < 2
        ? " Select at least one more animal to compare side by side."
        : " Your comparison is ready. Open the table to review differences.";
    const names = document.getElementById("compareTrayNames");
    if (names) {
        const selectedAnimals = state.comparisonIds
            .map(id => species.find(animal => animal.id === id))
            .filter(Boolean);
        names.textContent = selectedAnimals.length
            ? "Selected: " + selectedAnimals.map(animal => animal.name).join(" · ")
            : "";
    }
    const view = document.getElementById("viewComparison");
    if (view) {
        view.disabled = total < 2;
        view.textContent = total < 2 ? "Select one more species" : "Open side-by-side comparison ↓";
        view.setAttribute("aria-label", total < 2
            ? "Select at least two animals to compare"
            : "Scroll to the side-by-side animal comparison");
    }
}

function renderSpeciesComparison() {
    const panel = document.getElementById("speciesComparison");
    const table = document.getElementById("comparisonTable");
    const help = document.getElementById("comparisonHelp");
    if (!panel || !table) return;

    const selected = state.comparisonIds
        .map(id => species.find(animal => animal.id === id))
        .filter(Boolean);

    panel.classList.toggle("hidden", selected.length === 0);
    if (!selected.length) {
        table.innerHTML = "";
        return;
    }

    if (help) help.textContent = `${selected.length} species selected. This side-by-side table compares the information stored in the WildSphere catalogue; missing values are shown explicitly.`;

    const fields = [
        ["Common name", "name"],
        ["Scientific name", "scientific"],
        ["Animal class", "category"],
        ["Habitat", "habitat"],
        ["Geographic region", "region"],
        ["Geographic range", "geographicRange"],
        ["Conservation status", "status"],
        ["Diet", "diet"],
        ["Average lifespan", "lifespan"],
        ["Body size", "size"],
        ["Body weight", "weight"],
        ["Behaviour", "behavior"],
        ["Reproduction", "reproduction"],
        ["Adaptations", "adaptations"],
        ["Description", "description"]
    ];

    table.innerHTML = `
        <table class="w-full min-w-[640px] text-sm border-collapse explorer-comparison-table">
            <thead><tr>
                <th class="text-left text-gray-400 p-3 border-b border-white/10">Attribute</th>
                ${selected.map(animal => `<th class="text-left text-[#b7d3a5] p-3 border-b border-white/10">${escapeComparisonText(animal.name)}</th>`).join("")}
            </tr></thead>
            <tbody>
                ${fields.map(([label, key]) => `<tr>
                    <th class="text-left text-gray-400 font-medium p-3 align-top border-b border-white/5">${label}</th>
                    ${selected.map(animal => `<td class="text-gray-200 p-3 align-top border-b border-white/5 whitespace-normal">${escapeComparisonText(animal[key])}</td>`).join("")}
                </tr>`).join("")}
            </tbody>
        </table>
        <p class="text-xs text-gray-500 mt-3">Comparison data is sourced from the WildSphere animal catalogue. Measurements may vary by sex, age and subspecies; unavailable values are not estimated.</p>`;
}

// FAVORITES
// ------------------------------

async function loadFavorites() {
    state.favorites = [];

    if (!API.token()) {
        return;
    }

    try {
        const result = await API.request("/api/favorites");
        state.favorites = (result.data || []).map(animal => animal.id);
    } catch (error) {
        console.error("Could not load favorites:", error);
        state.favorites = [];
    }
}

async function toggleFavorite(id) {
    if (!API.token()) {
        alert("Please log in to save favorites.");
        window.location.href = "account.html";
        return;
    }

    const alreadyFavorite = state.favorites.includes(id);

    try {
        if (alreadyFavorite) {
            await API.request(`/api/favorites/${id}`, {
                method: "DELETE"
            });

            state.favorites = state.favorites.filter(fav => fav !== id);
        } else {
            await API.request(`/api/favorites/${id}`, {
                method: "POST"
            });

            if (!state.favorites.includes(id)) {
                state.favorites.push(id);
            }
        }

        render();

        if (state.currentDetail === id) {
            updateModalFavoriteButton(id);
        }
    } catch (error) {
        console.error("Favorite operation failed:", error);
        alert("Unable to update favorite. " + error.message);
    }
}

favoritesToggle.addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    state.page = 1;

    favoritesToggle.textContent = state.favoritesOnly
        ? "♥ Showing favorites only"
        : "♡ Show favorites only";

    favoritesToggle.classList.toggle("border-[#b7d3a5]", state.favoritesOnly);

    render();
});

// ------------------------------
// DETAIL MODAL
// ------------------------------

function recordRecentlyViewed(animal) {
    try {
        const key = "wildsphere_recently_viewed";
        const existing = JSON.parse(localStorage.getItem(key) || "[]");
        const item = {
            id: animal.id,
            name: animal.name,
            scientific: animal.scientific,
            image: animal.image,
            category: animal.category,
            status: animal.status,
            viewedAt: new Date().toISOString()
        };
        const updated = [item, ...existing.filter(entry => entry && entry.id !== animal.id)].slice(0, 8);
        localStorage.setItem(key, JSON.stringify(updated));
    } catch (error) {
        console.warn("Could not save recently viewed species:", error);
    }
}

function openDetails(id) {
    const animal = species.find(item => item.id === id);
    if (!animal) return;

    state.currentDetail = id;
    recordRecentlyViewed(animal);

    const detailImage = document.getElementById("detailImage");
    detailImage.onerror = () => {
        detailImage.onerror = null;
        detailImage.src = "./assets/animals/placeholder.svg";
    };
    detailImage.src = animal.image;
    document.getElementById("detailImage").alt = animal.name;
    document.getElementById("detailCategory").textContent = animal.category;
    document.getElementById("detailName").textContent = animal.name;
    document.getElementById("detailScientific").textContent = animal.scientific;
    document.getElementById("detailDescription").textContent = animal.description;
    document.getElementById("detailHabitat").textContent = animal.habitat;
    document.getElementById("detailStatus").textContent = animal.status;
    document.getElementById("detailDiet").textContent = animal.diet;
    document.getElementById("detailFact").textContent = animal.fact;
    renderRelatedSpecies(animal);
    loadTaxonomy(animal);
    loadPopulationTrend(animal);
    loadDistributionMap(animal);

    updateModalFavoriteButton(id);

    const modal = document.getElementById("explorerModal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
}

function updateModalFavoriteButton(id) {
    const button = document.getElementById("detailFavorite");
    const isFavorite = state.favorites.includes(id);

    button.textContent = isFavorite
        ? "♥ Remove from favorites"
        : "♡ Add to favorites";
}

document.getElementById("detailFavorite").addEventListener("click", () => {
    if (state.currentDetail) {
        toggleFavorite(state.currentDetail);
    }
});

function closeDetails() {
    const modal = document.getElementById("explorerModal");

    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeDetails);

document.getElementById("explorerModal").addEventListener("click", event => {
    if (event.target.id === "explorerModal") {
        closeDetails();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeDetails();
    }
});

// ------------------------------
// INPUT EVENTS
// ------------------------------

searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    state.page = 1;
    render();
});

categoryFilter.addEventListener("change", () => {
    state.category = categoryFilter.value;
    state.page = 1;
    render();
});

habitatFilter.addEventListener("change", () => {
    state.habitat = habitatFilter.value;
    state.page = 1;
    render();
});

regionFilter.addEventListener("change", () => {
    state.region = regionFilter.value;
    state.page = 1;
    render();
});

dietFilter.addEventListener("change", () => {
    state.diet = dietFilter.value;
    state.page = 1;
    render();
});

statusFilter.addEventListener("change", () => {
    state.status = statusFilter.value;
    state.page = 1;
    render();
});

sortFilter.addEventListener("change", () => {
    state.sort = sortFilter.value;
    state.page = 1;
    render();
});

// ------------------------------
// RESET
// ------------------------------

function resetAll() {
    state.search = "";
    state.category = "All";
    state.habitat = "All";
    state.region = "All";
    state.diet = "All";
    state.status = "All";
    state.sort = "default";
    state.favoritesOnly = false;
    state.page = 1;

    searchInput.value = "";
    categoryFilter.value = "All";
    habitatFilter.value = "All";
    regionFilter.value = "All";
    dietFilter.value = "All";
    statusFilter.value = "All";
    sortFilter.value = "default";

    favoritesToggle.textContent = "♡ Show favorites only";
    favoritesToggle.classList.remove("border-[#b7d3a5]");

    render();
}

document.getElementById("resetFilters").addEventListener("click", resetAll);
document.getElementById("emptyReset").addEventListener("click", resetAll);

document.getElementById("closeComparison")?.addEventListener("click", () => {
    document.getElementById("speciesComparison")?.classList.add("hidden");
});
document.getElementById("viewComparison")?.addEventListener("click", () => {
    const panel = document.getElementById("speciesComparison");
    if (!panel || state.comparisonIds.length < 2) return;
    panel.classList.remove("hidden");
    renderSpeciesComparison();
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
});
document.getElementById("clearComparison")?.addEventListener("click", () => {
    state.comparisonIds = [];
    render();
    renderSpeciesComparison();
    updateComparisonTray();
});
document.getElementById("closeComparison")?.addEventListener("click", () => {
    document.getElementById("speciesComparison")?.classList.add("hidden");
});


// Initial application start: load database records.
loadSpecies();
updateComparisonTray();

console.log("WildSphere Animal Explorer initialized.");
