
/* =========================================
   WILDSphere CONSERVATION HUB
========================================= */

// -------------------------------
// THREAT DATA
// -------------------------------

const conservationThreats = [
    {
        icon: "🌳",
        title: "Habitat loss",
        description: "Forests, wetlands and grasslands are converted for agriculture, roads, urban development and other land uses. Fragmentation can isolate wildlife populations."
    },
    {
        icon: "🦌",
        title: "Poaching & illegal trade",
        description: "Illegal hunting and wildlife trafficking threaten species targeted for meat, skins, horns, pets and other products."
    },
    {
        icon: "🌡️",
        title: "Climate change",
        description: "Changing temperatures, rainfall, sea levels and extreme events can alter habitats, food availability, migration patterns and breeding conditions."
    },
    {
        icon: "🎣",
        title: "Overexploitation",
        description: "Unsustainable fishing, hunting, harvesting and collection can remove organisms faster than populations can recover."
    },
    {
        icon: "🧪",
        title: "Pollution",
        description: "Plastic, pesticides, chemicals, noise and other forms of pollution can damage habitats and affect the health and survival of wildlife."
    },
    {
        icon: "🐾",
        title: "Human-wildlife conflict",
        description: "Encounters between people and wildlife can result in livestock losses, crop damage, property damage or risks to people and animals."
    }
];

// -------------------------------
// IUCN STATUS GUIDE
// -------------------------------

const conservationStatuses = [
    {
        code: "CR",
        name: "Critically Endangered",
        description: "Facing an extremely high risk of extinction in the wild."
    },
    {
        code: "EN",
        name: "Endangered",
        description: "Facing a very high risk of extinction in the wild."
    },
    {
        code: "VU",
        name: "Vulnerable",
        description: "Facing a high risk of extinction in the wild."
    },
    {
        code: "NT",
        name: "Near Threatened",
        description: "Close to qualifying for a threatened category."
    },
    {
        code: "LC",
        name: "Least Concern",
        description: "Evaluated and not currently classified as threatened."
    },
    {
        code: "DD",
        name: "Data Deficient",
        description: "Available information is insufficient to assess extinction risk."
    },
    {
        code: "EW",
        name: "Extinct in the Wild",
        description: "Survives only in captivity, cultivation or outside its former natural range."
    },
    {
        code: "EX",
        name: "Extinct",
        description: "There is no reasonable doubt that the last individual has died."
    }
];

// -------------------------------
// SPECIES DATA
// -------------------------------

const conservationSpecies = [
    {
        id: 1,
        name: "Vaquita",
        scientificName: "Phocoena sinus",
        status: "CR",
        statusName: "Critically Endangered",
        habitat: "Gulf of California",
        threats: ["Fishing", "Multiple threats"],
        mainThreat: "Fishing",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85",
        description: "The vaquita is a small porpoise found only in the northern Gulf of California. It is threatened primarily by accidental entanglement in fishing nets.",
        conservation: "Reducing harmful fishing-net use, enforcing protections and supporting alternative fishing practices are important conservation priorities."
    },
    {
        id: 2,
        name: "Javan Rhinoceros",
        scientificName: "Rhinoceros sondaicus",
        status: "CR",
        statusName: "Critically Endangered",
        habitat: "Tropical forest",
        threats: ["Habitat loss", "Poaching", "Multiple threats"],
        mainThreat: "Multiple threats",
        image: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?auto=format&fit=crop&w=1200&q=85",
        description: "The Javan rhinoceros is one of the world's rarest large mammals. Its surviving population is restricted to a very small area in Indonesia.",
        conservation: "Habitat protection, monitoring, protection against poaching and managing risks to a small population are critical."
    },
    {
        id: 3,
        name: "Hawksbill Turtle",
        scientificName: "Eretmochelys imbricata",
        status: "CR",
        statusName: "Critically Endangered",
        habitat: "Tropical oceans and coral reefs",
        threats: ["Fishing", "Habitat loss", "Multiple threats"],
        mainThreat: "Multiple threats",
        image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&w=1200&q=85",
        description: "The hawksbill turtle is a marine turtle associated with tropical reef environments. Its shell has historically been targeted for illegal trade.",
        conservation: "Protect nesting beaches, reduce bycatch, protect reef habitats and prevent illegal wildlife trade."
    },
    {
        id: 4,
        name: "Tiger",
        scientificName: "Panthera tigris",
        status: "EN",
        statusName: "Endangered",
        habitat: "Forests and grasslands of Asia",
        threats: ["Habitat loss", "Poaching", "Human conflict", "Multiple threats"],
        mainThreat: "Multiple threats",
        image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=85",
        description: "Tigers are powerful predators that depend on large connected habitats and sufficient prey. Their populations face pressures from habitat fragmentation, poaching and conflict.",
        conservation: "Protect connected habitats, prevent illegal trade, conserve prey species and support coexistence with local communities."
    },
    {
        id: 5,
        name: "Blue Whale",
        scientificName: "Balaenoptera musculus",
        status: "EN",
        statusName: "Endangered",
        habitat: "Open oceans",
        threats: ["Fishing", "Climate change", "Multiple threats"],
        mainThreat: "Multiple threats",
        image: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=1200&q=85",
        description: "The blue whale is the largest animal known to have lived on Earth. It depends on healthy marine environments and abundant prey.",
        conservation: "Reduce vessel collisions, manage fishing-related risks, monitor populations and protect important feeding and migration areas."
    },
    {
        id: 6,
        name: "Asian Elephant",
        scientificName: "Elephas maximus",
        status: "EN",
        statusName: "Endangered",
        habitat: "Asian forests and grasslands",
        threats: ["Habitat loss", "Poaching", "Human conflict", "Multiple threats"],
        mainThreat: "Human conflict",
        image: "https://images.unsplash.com/photo-1557050543-4d5f8a6a6f0d?auto=format&fit=crop&w=1200&q=85",
        description: "Asian elephants are intelligent social mammals that require large areas for food, water and movement. Habitat fragmentation can bring elephants into conflict with people.",
        conservation: "Maintain wildlife corridors, protect habitats, support community coexistence and reduce illegal ivory trade."
    },
    {
        id: 7,
        name: "Giant Panda",
        scientificName: "Ailuropoda melanoleuca",
        status: "VU",
        statusName: "Vulnerable",
        habitat: "Mountain forests of China",
        threats: ["Habitat loss", "Multiple threats"],
        mainThreat: "Habitat loss",
        image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1200&q=85",
        description: "Giant pandas depend on bamboo-rich mountain forests. Habitat fragmentation can separate populations and reduce access to suitable habitat.",
        conservation: "Protect forest habitat, improve connectivity between populations and support long-term habitat management."
    },
    {
        id: 8,
        name: "Snow Leopard",
        scientificName: "Panthera uncia",
        status: "VU",
        statusName: "Vulnerable",
        habitat: "High mountain ecosystems",
        threats: ["Habitat loss", "Human conflict", "Climate change", "Multiple threats"],
        mainThreat: "Human conflict",
        image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1200&q=85",
        description: "Snow leopards inhabit rugged mountain landscapes across Central and South Asia. They face pressures from habitat changes, prey decline and conflict with livestock owners.",
        conservation: "Protect mountain habitat, maintain wild prey, support livestock protection measures and work with local communities."
    },
    {
        id: 9,
        name: "African Forest Elephant",
        scientificName: "Loxodonta cyclotis",
        status: "CR",
        statusName: "Critically Endangered",
        habitat: "Central and West African forests",
        threats: ["Habitat loss", "Poaching", "Multiple threats"],
        mainThreat: "Multiple threats",
        image: "https://images.unsplash.com/photo-1557050543-4d5f8a6a6f0d?auto=format&fit=crop&w=1200&q=85",
        description: "African forest elephants live in tropical forests and help shape forest ecosystems through feeding and seed dispersal.",
        conservation: "Protect forests, combat illegal ivory trade, monitor populations and support forest communities."
    },
    {
        id: 10,
        name: "Red Panda",
        scientificName: "Ailurus fulgens",
        status: "EN",
        statusName: "Endangered",
        habitat: "Himalayan forests",
        threats: ["Habitat loss", "Human conflict", "Multiple threats"],
        mainThreat: "Habitat loss",
        image: "https://images.unsplash.com/photo-1525857231451-ec22a8a6c4b9?auto=format&fit=crop&w=1200&q=85",
        description: "Red pandas live in temperate forests with bamboo and tree cover. Habitat fragmentation and other pressures affect populations across their range.",
        conservation: "Protect connected forest habitats, reduce fragmentation, prevent illegal trade and support community conservation."
    }
];

// -------------------------------
// CONSERVATION INITIATIVES
// -------------------------------

const conservationInitiatives = [
    {
        icon: "🌳",
        title: "Habitat restoration",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85",
        description: "Restore damaged forests, wetlands, grasslands and other habitats so wildlife can recover and ecosystems can function.",
        actions: ["Native planting", "Habitat connectivity", "Wetland restoration"]
    },
    {
        icon: "🛡️",
        title: "Protected areas",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85",
        description: "Protected areas help conserve habitats, wildlife populations and important ecological processes.",
        actions: ["National parks", "Wildlife reserves", "Marine protected areas"]
    },
    {
        icon: "🤝",
        title: "Community conservation",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=85",
        description: "Working with local communities can support coexistence, sustainable livelihoods and long-term wildlife protection.",
        actions: ["Education", "Local participation", "Coexistence projects"]
    },
    {
        icon: "🔬",
        title: "Research & monitoring",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85",
        description: "Research, wildlife surveys and monitoring help conservation teams understand populations and evaluate protection efforts.",
        actions: ["Population surveys", "Camera traps", "Habitat monitoring"]
    }
];

// -------------------------------
// ACTIONS
// -------------------------------

const conservationActions = [
    {
        icon: "♻️",
        title: "Reduce waste",
        description: "Avoid single-use products where possible, reuse materials and dispose of waste responsibly."
    },
    {
        icon: "🌱",
        title: "Choose responsibly",
        description: "Support responsible products and avoid buying items made from illegally traded wildlife."
    },
    {
        icon: "📚",
        title: "Learn and share",
        description: "Understand local wildlife, conservation issues and credible sources. Share accurate information."
    },
    {
        icon: "🏞️",
        title: "Respect wildlife",
        description: "Observe animals from a safe distance. Never feed, touch or disturb wild animals."
    },
    {
        icon: "🤲",
        title: "Support conservation",
        description: "Support credible conservation organisations, habitat restoration and community projects."
    },
    {
        icon: "🚯",
        title: "Protect habitats",
        description: "Keep natural areas clean, follow local rules and avoid damaging vegetation or wildlife habitats."
    }
];

// -------------------------------
// STATE
// -------------------------------

const conservationState = {
    search: "",
    status: "All",
    threat: "All"
};

// -------------------------------
// ELEMENTS
// -------------------------------

const threatGrid = document.getElementById("threatGrid");
const statusGuideGrid = document.getElementById("statusGuideGrid");
const conservationSpeciesGrid = document.getElementById("conservationSpeciesGrid");
const initiativeGrid = document.getElementById("initiativeGrid");
const actionGrid = document.getElementById("actionGrid");

const conservationSearch = document.getElementById("conservationSearch");
const statusFilter = document.getElementById("statusFilter");
const threatFilter = document.getElementById("threatFilter");

const conservationEmpty = document.getElementById("conservationEmpty");
const conservationResultText = document.getElementById("conservationResultText");

// -------------------------------
// RENDER THREATS
// -------------------------------

function renderThreats() {
    threatGrid.innerHTML = conservationThreats.map(threat => `
        <article class="threat-card">
            <div class="threat-icon">${threat.icon}</div>
            <h3 class="threat-title">${threat.title}</h3>
            <p class="threat-description">${threat.description}</p>
        </article>
    `).join("");
}

// -------------------------------
// RENDER STATUS GUIDE
// -------------------------------

function renderStatusGuide() {
    statusGuideGrid.innerHTML = conservationStatuses.map(status => `
        <article class="status-guide-card">
            <span class="status-code status-${status.code}">${status.code}</span>
            <h3 class="font-semibold mb-2">${status.name}</h3>
            <p class="text-sm text-gray-400 leading-6">${status.description}</p>
        </article>
    `).join("");
}

// -------------------------------
// FILTER SPECIES
// -------------------------------

function getFilteredConservationSpecies() {
    return conservationSpecies.filter(species => {
        const search = conservationState.search.toLowerCase();

        const searchableText = [
            species.name,
            species.scientificName,
            species.statusName,
            species.habitat,
            species.description,
            species.conservation,
            ...species.threats
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search);

        const matchesStatus =
            conservationState.status === "All" ||
            species.status === conservationState.status;

        const matchesThreat =
            conservationState.threat === "All" ||
            species.threats.includes(conservationState.threat);

        return matchesSearch && matchesStatus && matchesThreat;
    });
}

// -------------------------------
// SPECIES CARD
// -------------------------------

function renderConservationSpeciesCard(species) {
    return `
        <article class="conservation-card">

            <img
                class="conservation-card-image"
                src="${species.image}"
                alt="${species.name}"
                loading="lazy"
            >

            <div class="conservation-card-overlay"></div>

            <div class="conservation-card-content">

                <span class="conservation-status-pill status-${species.status}">
                    ${species.status} • ${species.statusName}
                </span>

                <h3 class="text-3xl serif mb-2">${species.name}</h3>

                <p class="text-sm italic text-gray-300 mb-3">
                    ${species.scientificName}
                </p>

                <p class="text-sm text-gray-300 mb-3">
                    ${species.habitat}
                </p>

                <p class="text-xs text-gray-400 leading-5 mb-4">
                    ${species.description}
                </p>

                <div class="flex flex-wrap gap-2 mb-4">
                    ${species.threats.slice(0, 3).map(threat =>
                        `<span class="extinct-cause-tag">${threat}</span>`
                    ).join("")}
                </div>

                <a href="explorer.html" class="btn-outline !py-2 !px-4 text-sm w-fit">
                    Explore wildlife ↗
                </a>

            </div>

        </article>
    `;
}

// -------------------------------
// RENDER SPECIES
// -------------------------------

function renderConservationSpecies() {
    const filtered = getFilteredConservationSpecies();

    conservationSpeciesGrid.innerHTML =
        filtered.map(renderConservationSpeciesCard).join("");

    conservationResultText.textContent =
        `Showing ${filtered.length} of ${conservationSpecies.length} featured species`;

    conservationEmpty.classList.toggle("hidden", filtered.length > 0);
    conservationSpeciesGrid.classList.toggle("hidden", filtered.length === 0);
}

// -------------------------------
// RENDER INITIATIVES
// -------------------------------

function renderInitiatives() {
    initiativeGrid.innerHTML = conservationInitiatives.map(initiative => `
        <article class="initiative-card">

            <img
                class="initiative-image"
                src="${initiative.image}"
                alt="${initiative.title}"
                loading="lazy"
            >

            <div class="initiative-content">

                <div class="text-2xl mb-3">${initiative.icon}</div>

                <h3 class="text-2xl serif mb-3">${initiative.title}</h3>

                <p class="text-sm text-gray-400 leading-7 mb-5">
                    ${initiative.description}
                </p>

                <div class="flex flex-wrap gap-2">
                    ${initiative.actions.map(action =>
                        `<span class="extinct-cause-tag">${action}</span>`
                    ).join("")}
                </div>

            </div>
        </article>
    `).join("");
}

// -------------------------------
// RENDER ACTIONS
// -------------------------------

function renderActions() {
    actionGrid.innerHTML = conservationActions.map(action => `
        <article class="action-card">
            <div class="action-card-icon">${action.icon}</div>

            <div>
                <h3 class="font-semibold mb-2">${action.title}</h3>
                <p class="text-sm text-gray-400 leading-6">${action.description}</p>
            </div>
        </article>
    `).join("");
}

// -------------------------------
// SEARCH
// -------------------------------

conservationSearch.addEventListener("input", () => {
    conservationState.search = conservationSearch.value;
    renderConservationSpecies();
});

// -------------------------------
// STATUS FILTER
// -------------------------------

statusFilter.addEventListener("change", () => {
    conservationState.status = statusFilter.value;
    renderConservationSpecies();
});

// -------------------------------
// THREAT FILTER
// -------------------------------

threatFilter.addEventListener("change", () => {
    conservationState.threat = threatFilter.value;
    renderConservationSpecies();
});

// -------------------------------
// RESET
// -------------------------------

function resetConservationFilters() {
    conservationState.search = "";
    conservationState.status = "All";
    conservationState.threat = "All";

    conservationSearch.value = "";
    statusFilter.value = "All";
    threatFilter.value = "All";

    renderConservationSpecies();
}

document.getElementById("conservationReset")
    .addEventListener("click", resetConservationFilters);

document.getElementById("conservationEmptyReset")
    .addEventListener("click", resetConservationFilters);

// -------------------------------

/* LIVE CATALOGUE CONSERVATION INSIGHTS */
function escapeConservationText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
}

function renderConservationBreakdown(elementId, rows, labelKey) {
    const element = document.getElementById(elementId);
    if (!element) return;
    if (!Array.isArray(rows) || rows.length === 0) {
        element.innerHTML = '<p class="text-sm text-gray-500">No catalogue records available.</p>';
        return;
    }
    const max = Math.max(...rows.map(row => Number(row.catalogueCount) || 0), 1);
    element.innerHTML = rows.map(row => {
        const label = escapeConservationText(row[labelKey] || "Not specified");
        const count = Number(row.catalogueCount) || 0;
        const width = Math.max(0, Math.min(100, count / max * 100));
        return `<div>
            <div class="flex justify-between gap-3 text-sm mb-1">
                <span class="text-gray-300">${label}</span>
                <span class="text-[#b7d3a5] tabular-nums">${count}</span>
            </div>
            <div class="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div class="h-full rounded-full bg-[#b7d3a5]" style="width:${width}%"></div>
            </div>
        </div>`;
    }).join("");
}

function normalizeConservationStatus(value) {
    const status = String(value || "").trim().toLowerCase();
    const aliases = {
        cr: "Critically Endangered",
        "critically endangered": "Critically Endangered",
        en: "Endangered",
        endangered: "Endangered",
        vu: "Vulnerable",
        vulnerable: "Vulnerable",
        nt: "Near Threatened",
        "near threatened": "Near Threatened",
        lc: "Least Concern",
        "least concern": "Least Concern",
        dd: "Data Deficient",
        "data deficient": "Data Deficient",
        ew: "Extinct in the Wild",
        "extinct in the wild": "Extinct in the Wild",
        ex: "Extinct",
        extinct: "Extinct"
    };
    return aliases[status] || (value ? String(value).trim() : "Not specified");
}

function buildConservationOverviewFromAnimals(animals) {
    const isExtinct = animal => Boolean(animal.isExtinct ?? animal.IsExtinct) ||
        normalizeConservationStatus(animal.conservationStatus ?? animal.ConservationStatus) === "Extinct";
    const statusOf = animal => normalizeConservationStatus(animal.conservationStatus ?? animal.ConservationStatus);
    const countBy = (key, label) => {
        const counts = new Map();
        animals.forEach(animal => {
            const value = String(animal[key] ?? animal[key[0].toUpperCase() + key.slice(1)] ?? "").trim() || "Not specified";
            counts.set(value, (counts.get(value) || 0) + 1);
        });
        return [...counts.entries()]
            .map(([value, catalogueCount]) => ({ [label]: value, catalogueCount }))
            .sort((a, b) => b.catalogueCount - a.catalogueCount)
            .slice(0, 10);
    };

    const statusCounts = new Map();
    animals.forEach(animal => {
        const status = statusOf(animal);
        statusCounts.set(status, (statusCounts.get(status) || 0) + 1);
    });

    return {
        generatedAt: new Date().toISOString(),
        dataScope: "WildSphere catalogue records; not global population totals",
        summary: {
            totalSpeciesInCatalogue: animals.length,
            extinctSpeciesInCatalogue: animals.filter(isExtinct).length,
            livingSpeciesInCatalogue: animals.filter(animal => !isExtinct(animal)).length,
            atRiskSpeciesInCatalogue: animals.filter(animal =>
                !isExtinct(animal) && ["Critically Endangered", "Endangered", "Vulnerable"].includes(statusOf(animal))
            ).length,
            featuredLivingSpecies: animals.filter(animal =>
                Boolean(animal.isFeatured ?? animal.IsFeatured) && !isExtinct(animal)
            ).length
        },
        statusBreakdown: [...statusCounts.entries()]
            .map(([status, catalogueCount]) => ({ status, catalogueCount }))
            .sort((a, b) => b.catalogueCount - a.catalogueCount),
        habitatBreakdown: countBy("habitat", "habitat"),
        regionBreakdown: countBy("region", "region")
    };
}

async function loadConservationOverview() {
    const status = document.getElementById("conservationOverviewStatus");
    const cards = document.getElementById("conservationOverviewCards");
    if (!status || !cards || !window.API) return;

    const metrics = [
        ["Catalogue species", "totalSpeciesInCatalogue", "Animal profiles stored in the WildSphere database."],
        ["Living species", "livingSpeciesInCatalogue", "Catalogue profiles not marked as extinct."],
        ["Extinct species", "extinctSpeciesInCatalogue", "Catalogue profiles marked as extinct."],
        ["At-risk species", "atRiskSpeciesInCatalogue", "Living catalogue profiles rated Vulnerable, Endangered or Critically Endangered."],
        ["Featured species", "featuredLivingSpecies", "Living profiles marked as featured in WildSphere."]
    ];

    try {
        let data = null;
        let usedFallback = false;

        try {
            const response = await API.request("/api/conservation/overview");
            data = response.data?.summary ? response.data : response;
        } catch (overviewError) {
            console.warn("Conservation overview endpoint unavailable; trying animal catalogue:", overviewError);
        }

        if (!data?.summary || Number(data.summary.totalSpeciesInCatalogue) === 0) {
            const animalResponse = await API.request("/api/animals?page=1&pageSize=100&sortBy=name");
            const animals = Array.isArray(animalResponse.data) ? animalResponse.data : [];
            if (animals.length > 0) {
                data = buildConservationOverviewFromAnimals(animals);
                usedFallback = true;
            } else if (!data?.summary) {
                throw new Error("The API returned no conservation summary and no animal catalogue records.");
            }
        }

        const summary = data.summary || {};
        cards.innerHTML = metrics.map(([label, key, explanation]) => `<article class="glass rounded-2xl p-5 insight-metric" title="${escapeConservationText(explanation)}">
            <p class="text-xs text-gray-400 leading-5">${label}</p>
            <p class="text-3xl serif text-[#b7d3a5] mt-2 tabular-nums">${Number(summary[key]) || 0}</p>
            <p class="text-xs text-gray-500 leading-5 mt-2">${explanation}</p>
        </article>`).join("");

        renderConservationBreakdown("conservationStatusBreakdown", data.statusBreakdown, "status");
        renderConservationBreakdown("conservationHabitatBreakdown", data.habitatBreakdown, "habitat");
        renderConservationBreakdown("conservationRegionBreakdown", data.regionBreakdown, "region");

        const updated = document.getElementById("conservationOverviewUpdated");
        if (updated && data.generatedAt) {
            const date = new Date(data.generatedAt);
            updated.textContent = Number.isNaN(date.getTime())
                ? "Counts reflect WildSphere database records only."
                : `Catalogue snapshot generated ${date.toLocaleString()} · Counts reflect database records only.`;
        }
        status.textContent = usedFallback
            ? "Catalogue data loaded from the animal records endpoint."
            : Number(summary.totalSpeciesInCatalogue) > 0
                ? "Live catalogue summary loaded."
                : "No animal records are currently available in the WildSphere catalogue.";
    } catch (error) {
        status.textContent = "Live catalogue insights are temporarily unavailable. The educational conservation guide remains available.";
        cards.innerHTML = "";
        console.error("Unable to load conservation overview:", error);
    }
}


/* COUNTRY BIODIVERSITY INTELLIGENCE — GBIF */
const countryNames = {
    IN: "India", US: "United States", BR: "Brazil", AU: "Australia", ID: "Indonesia",
    ZA: "South Africa", KE: "Kenya", GB: "United Kingdom", CA: "Canada", MX: "Mexico",
    CN: "China", NZ: "New Zealand"
};
const iucnCategoryNames = {
    CR: "Critically Endangered", EN: "Endangered", VU: "Vulnerable",
    NT: "Near Threatened", LC: "Least Concern", DD: "Data Deficient",
    EW: "Extinct in the Wild", EX: "Extinct", NE: "Not Evaluated"
};

function renderCountryFacet(targetId, rows, labelMap = {}) {
    const target = document.getElementById(targetId);
    if (!target) return;
    if (!Array.isArray(rows) || rows.length === 0) {
        target.innerHTML = '<p class="text-sm text-gray-500">No facet data returned by GBIF for this country.</p>';
        return;
    }
    const max = Math.max(...rows.map(row => Number(row.count) || 0), 1);
    target.innerHTML = rows.map(row => {
        const raw = String(row.name || "Not specified");
        const label = escapeConservationText(labelMap[raw] || raw.replaceAll("_", " ").toLowerCase().replace(/\\b\\w/g, char => char.toUpperCase()));
        const count = Number(row.count) || 0;
        const width = Math.max(0, Math.min(100, count / max * 100));
        return `<div>
            <div class="flex justify-between gap-3 text-sm mb-1"><span class="text-gray-300">${label}</span><span class="text-[#b7d3a5] tabular-nums">${count.toLocaleString()}</span></div>
            <div class="h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full bg-[#b7d3a5]" style="width:${width}%"></div></div>
        </div>`;
    }).join("");
}

let countryBiodiversityRequestId = 0;
async function loadCountryBiodiversity() {
    const requestId = ++countryBiodiversityRequestId;
    const select = document.getElementById("biodiversityCountry");
    const status = document.getElementById("countryBiodiversityStatus");
    const results = document.getElementById("countryBiodiversityResults");
    const button = document.getElementById("loadCountryBiodiversity");
    if (!select || !status || !results || !button || !window.API) return;
    const country = select.value;
    button.disabled = true;
    button.textContent = "Loading…";
    status.textContent = `Retrieving GBIF occurrence records for ${countryNames[country] || country}…`;
    results.classList.add("hidden");
    try {
        const data = await API.countryBiodiversity(country);
        if (requestId !== countryBiodiversityRequestId || select.value !== country) return;
        const metrics = document.getElementById("countryBiodiversityMetrics");
        const categoryRecords = (Array.isArray(data.iucnCategoryRecords) ? data.iucnCategoryRecords : [])
            .reduce((sum, item) => sum + (Number(item.count) || 0), 0);
        const recordTypeCount = (Array.isArray(data.occurrenceRecordTypes) ? data.occurrenceRecordTypes : []).length;
        metrics.innerHTML = [
            ["Indexed occurrence records", Number(data.totalOccurrenceRecords || 0).toLocaleString(), "All occurrence records GBIF reports for this country query. A record is not an individual animal."],
            ["Records with an IUCN category", categoryRecords.toLocaleString(), "Sum of GBIF records carrying an IUCN category facet in this response. Not a count of unique threatened species."],
            ["Record types returned", String(recordTypeCount), "Number of occurrence-record documentation types returned in the facet response, not a biodiversity total."]
        ].map(([label, value, explanation]) => `<article class="glass rounded-2xl p-5 insight-metric"><p class="text-xs text-gray-400">${label}</p><p class="text-2xl serif text-[#b7d3a5] mt-2">${escapeConservationText(value)}</p><p class="text-xs text-gray-500 leading-5 mt-2">${explanation}</p></article>`).join("");
        renderCountryFacet("countryStatusBreakdown", data.iucnCategoryRecords, iucnCategoryNames);
        renderCountryFacet("countryRecordBreakdown", data.occurrenceRecordTypes);
        const taxa = document.getElementById("countryTopTaxa");
        const topTaxa = Array.isArray(data.mostRecordedTaxa) ? data.mostRecordedTaxa : [];
        taxa.innerHTML = topTaxa.length ? topTaxa.map(item => `<div class="flex justify-between gap-3 text-sm border-b border-white/5 pb-2"><a class="text-gray-200 hover:text-[#b7d3a5] underline" href="${escapeConservationText(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeConservationText(item.scientificName)}</a><span class="text-[#b7d3a5] tabular-nums">${Number(item.occurrenceRecords || 0).toLocaleString()}</span></div>`).join("") : '<p class="text-sm text-gray-500">No species-key facets were returned.</p>';
        document.getElementById("countryBiodiversityNote").textContent = data.interpretation || "GBIF occurrence records are not population estimates or a complete national inventory.";
        document.getElementById("countryBiodiversitySource").href = data.sourceUrl || "https://www.gbif.org/";
        results.classList.remove("hidden");
        status.textContent = `Loaded GBIF records for ${countryNames[data.country] || data.country}. Retrieved ${new Date(data.retrievedAt).toLocaleString()}.`;
    } catch (error) {
        if (requestId !== countryBiodiversityRequestId) return;
        status.textContent = error.message || "Country biodiversity data is temporarily unavailable.";
    } finally {
        if (requestId === countryBiodiversityRequestId) {
            button.disabled = false;
            button.textContent = "Load country insights";
        }
    }
}
const countryLoadButton = document.getElementById("loadCountryBiodiversity");
if (countryLoadButton) countryLoadButton.addEventListener("click", loadCountryBiodiversity);
const countrySelect = document.getElementById("biodiversityCountry");
if (countrySelect) countrySelect.addEventListener("change", loadCountryBiodiversity);
if (countrySelect) loadCountryBiodiversity();

// INITIALIZATION
// -------------------------------

renderThreats();
renderStatusGuide();
renderConservationSpecies();
renderInitiatives();
renderActions();
loadConservationOverview();

console.log("WildSphere Conservation Hub initialized.");
