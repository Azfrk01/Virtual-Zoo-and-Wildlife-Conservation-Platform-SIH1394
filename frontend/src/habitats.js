
const habitats = [
    {
        id: 1,
        name: "African Savanna",
        type: "Terrestrial",
        location: "Eastern & Southern Africa",
        climate: "Warm year-round with distinct wet and dry seasons",
        vegetation: "Tall grasses, acacia trees and scattered shrubs",
        threats: "Habitat conversion, poaching, climate change and human-wildlife conflict",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85",
        description: "The African savanna is a vast landscape of grasslands dotted with trees. It supports extraordinary biodiversity and some of the world's most iconic large mammals. Seasonal rainfall influences plant growth, migration and predator-prey relationships.",
        importance: "Savannas store carbon, support large herbivore populations, maintain food webs and sustain communities. Seasonal movement of animals helps distribute nutrients across the landscape.",
        conservation: [
            "Protect wildlife migration corridors.",
            "Support community-based conservation.",
            "Reduce illegal wildlife trade and poaching.",
            "Restore degraded grassland ecosystems."
        ],
        animals: ["African Lion", "African Elephant", "Giraffe", "Cheetah", "Ostrich"]
    },
    {
        id: 2,
        name: "Tropical Rainforest",
        type: "Terrestrial",
        location: "South America, Africa & Southeast Asia",
        climate: "Hot, humid and rainy throughout much of the year",
        vegetation: "Dense evergreen trees, vines, epiphytes and layered canopy",
        threats: "Deforestation, agriculture, logging, mining and climate change",
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=85",
        description: "Tropical rainforests contain complex layers of vegetation and exceptionally high biodiversity. Warm temperatures and abundant rainfall create ideal conditions for countless plants, animals, fungi and microorganisms.",
        importance: "Rainforests regulate climate, store carbon, influence rainfall patterns, protect soil and contain immense biological diversity. They also support Indigenous peoples and local communities.",
        conservation: [
            "Protect intact forest landscapes.",
            "Promote sustainable agriculture and forestry.",
            "Restore degraded forest areas.",
            "Support Indigenous-led forest protection."
        ],
        animals: ["Jaguar", "Macaw", "Orangutan", "Poison Dart Frog", "Pangolin"]
    },
    {
        id: 3,
        name: "Temperate Forest",
        type: "Terrestrial",
        location: "Europe, Asia & North America",
        climate: "Four seasons with moderate rainfall",
        vegetation: "Deciduous trees, conifers, shrubs and forest floor plants",
        threats: "Logging, urbanisation, fragmentation and invasive species",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85",
        description: "Temperate forests experience seasonal changes, including warm summers and cooler winters. Many contain a mixture of deciduous and evergreen trees, supporting wildlife adapted to changing conditions.",
        importance: "These forests help regulate local climates, store carbon, protect watersheds, reduce soil erosion and provide habitat for a wide variety of organisms.",
        conservation: [
            "Protect old-growth forest areas.",
            "Use sustainable forestry practices.",
            "Connect fragmented forest habitats.",
            "Control invasive species."
        ],
        animals: ["Gray Wolf", "Giant Panda", "Red Panda", "Brown Bear", "Deer"]
    },
    {
        id: 4,
        name: "Arctic Tundra",
        type: "Terrestrial",
        location: "Northern polar regions",
        climate: "Extremely cold, windy and seasonally dark",
        vegetation: "Mosses, lichens, grasses and low-growing shrubs",
        threats: "Climate warming, melting permafrost and industrial development",
        image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1200&q=85",
        description: "The Arctic tundra is a cold, treeless landscape where low temperatures and short growing seasons limit vegetation. Many species have specialised adaptations for survival in extreme conditions.",
        importance: "Tundra and permafrost influence global climate systems and store large quantities of carbon. Arctic wildlife also represents specialised adaptations to extreme environments.",
        conservation: [
            "Reduce greenhouse gas emissions.",
            "Protect sensitive breeding grounds.",
            "Limit disturbance from industrial activity.",
            "Monitor permafrost and wildlife populations."
        ],
        animals: ["Polar Bear", "Arctic Fox", "Caribou", "Snowy Owl"]
    },
    {
        id: 5,
        name: "Ocean",
        type: "Aquatic",
        location: "Global marine environments",
        climate: "Varies from tropical warm seas to polar waters",
        vegetation: "Phytoplankton, seaweed, seagrass and marine algae",
        threats: "Plastic pollution, overfishing, warming and ocean acidification",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85",
        description: "Marine ecosystems cover most of Earth's surface and contain diverse life forms. Oceans include coastal waters, open ocean, coral reefs, deep sea and many other interconnected environments.",
        importance: "Oceans regulate climate, absorb heat and carbon, produce a substantial portion of Earth's oxygen through marine photosynthesis and provide food and livelihoods.",
        conservation: [
            "Reduce plastic and chemical pollution.",
            "Support sustainable fisheries.",
            "Protect marine protected areas.",
            "Reduce carbon emissions and ocean warming."
        ],
        animals: ["Blue Whale", "Dolphin", "Great White Shark", "Green Sea Turtle"]
    },
    {
        id: 6,
        name: "Desert",
        type: "Terrestrial",
        location: "Africa, Asia, Australia & the Americas",
        climate: "Very low rainfall; temperatures may vary dramatically",
        vegetation: "Cacti, succulents, drought-resistant shrubs and sparse grasses",
        threats: "Groundwater depletion, land degradation and climate change",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85",
        description: "Deserts are regions that receive very little precipitation. Some are hot, while others are cold. Desert species have adaptations that help conserve water and tolerate extreme temperatures.",
        importance: "Deserts contain unique biodiversity, specialised food webs, mineral resources and fragile soils. Many desert organisms are highly adapted to conditions found nowhere else.",
        conservation: [
            "Prevent overgrazing and land degradation.",
            "Manage water resources responsibly.",
            "Protect native desert species.",
            "Restore damaged desert landscapes."
        ],
        animals: ["Fennec Fox", "Meerkat", "Cheetah"]
    },
    {
        id: 7,
        name: "Wetlands",
        type: "Mixed",
        location: "Worldwide",
        climate: "Varies; waterlogged conditions are the defining feature",
        vegetation: "Reeds, grasses, aquatic plants and mangrove vegetation",
        threats: "Drainage, pollution, land conversion and invasive species",
        image: "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?auto=format&fit=crop&w=1200&q=85",
        description: "Wetlands include marshes, swamps, floodplains, mangroves and other ecosystems where water shapes soil, vegetation and wildlife. They are among the most productive ecosystems.",
        importance: "Wetlands filter water, reduce floods, store carbon, provide nursery areas for aquatic life and support migratory birds and many other species.",
        conservation: [
            "Restore drained wetlands.",
            "Reduce agricultural and industrial pollution.",
            "Protect mangroves and floodplains.",
            "Maintain natural water flows."
        ],
        animals: ["Hippopotamus", "Flamingo", "Bald Eagle", "Green Sea Turtle"]
    },
    {
        id: 8,
        name: "Mountain Ecosystems",
        type: "Mixed",
        location: "High-altitude regions worldwide",
        climate: "Cooler temperatures, changing weather and reduced oxygen at altitude",
        vegetation: "Alpine grasses, shrubs, conifers and specialised plants",
        threats: "Climate change, habitat fragmentation, tourism pressure and poaching",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
        description: "Mountain ecosystems contain many climate zones across different elevations. Wildlife and plants adapt to steep terrain, changing temperatures and limited resources.",
        importance: "Mountains supply freshwater to large populations, protect biodiversity, influence weather and contain species adapted to specialised environments.",
        conservation: [
            "Protect high-altitude habitats.",
            "Manage tourism responsibly.",
            "Preserve wildlife corridors.",
            "Monitor climate impacts on mountain species."
        ],
        animals: ["Snow Leopard", "Gray Wolf", "Bengal Tiger"]
    }
];

// ------------------------------
// STATE
// ------------------------------

const habitatState = {
    search: "",
    type: "All"
};

// ------------------------------
// ELEMENTS
// ------------------------------

const habitatGrid = document.getElementById("habitatGrid");
const habitatSearch = document.getElementById("habitatSearch");
const habitatTypeFilter = document.getElementById("habitatTypeFilter");
const habitatEmpty = document.getElementById("habitatEmpty");
const habitatResultText = document.getElementById("habitatResultText");
const habitatModal = document.getElementById("habitatModal");

// ------------------------------
// FILTER HABITATS
// ------------------------------

function getFilteredHabitats() {
    return habitats.filter(habitat => {
        const search = habitatState.search.toLowerCase();

        const searchableText = [
            habitat.name,
            habitat.type,
            habitat.location,
            habitat.climate,
            habitat.vegetation,
            habitat.threats,
            habitat.description,
            ...habitat.animals
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search);
        const matchesType =
            habitatState.type === "All" || habitat.type === habitatState.type;

        return matchesSearch && matchesType;
    });
}

// ------------------------------

// Saved habitats
let savedHabitatNames = [];

async function loadSavedHabitats() {
    try {
        const response = await API.request("/api/saved-habitats");
        savedHabitatNames = (response.data || []).map(item => item.habitatName);
        renderHabitats();
    } catch (error) {
        console.error("Could not load saved habitats:", error);
    }
}

async function toggleSavedHabitat(name) {
    const isSaved = savedHabitatNames.includes(name);

    try {
        if (isSaved) {
            await API.request("/api/saved-habitats/" + encodeURIComponent(name), {
                method: "DELETE"
            });
            savedHabitatNames = savedHabitatNames.filter(item => item !== name);
        } else {
            await API.request("/api/saved-habitats", {
                method: "POST",
                body: JSON.stringify({ habitatName: name })
            });
            savedHabitatNames.push(name);
        }

        renderHabitats();
    } catch (error) {
        console.error(error);
        alert("Unable to save habitat. Please login and try again.");
    }
}

// RENDER HABITAT CARD
// ------------------------------

function renderHabitatCard(habitat) {
    return `
        <article class="habitat-card relative" data-habitat="${habitat.id}">
            <button
                type="button"
                class="absolute right-4 top-4 z-[100] rounded-full border border-white/40 bg-black/75 px-4 py-2 text-sm font-semibold text-white shadow-lg cursor-pointer"
                data-save-habitat="${habitat.name}"
            >
                ${savedHabitatNames.includes(habitat.name) ? "♥ Saved" : "♡ Save"}
            </button>

            <img
                class="habitat-card-image"
                src="${habitat.image}"
                alt="${habitat.name}"
                loading="lazy"
            >

            <div class="habitat-card-overlay"></div>

            <div class="habitat-card-content">
                <span class="habitat-type-pill mb-4">${habitat.type} ecosystem</span>

                <h2 class="text-3xl serif mb-2">${habitat.name}</h2>

                <p class="text-sm text-gray-300 mb-4">
                    ${habitat.location}
                </p>

                <div class="flex flex-wrap gap-2">
                    ${habitat.animals.slice(0, 3).map(animal =>
                        `<span class="habitat-species-tag">${animal}</span>`
                    ).join("")}
                </div>

                <div class="habitat-action">
                    <span>Explore ecosystem</span>
                    <span>↗</span>
                </div>

            </div>
        </article>
    `;
}

// ------------------------------
// RENDER
// ------------------------------

function renderHabitats() {
    const filtered = getFilteredHabitats();

    habitatGrid.innerHTML = filtered.map(renderHabitatCard).join("");

    habitatResultText.textContent =
        `Showing ${filtered.length} of ${habitats.length} ecosystems`;

    habitatEmpty.classList.toggle("hidden", filtered.length > 0);
    habitatGrid.classList.toggle("hidden", filtered.length === 0);

    document.querySelectorAll("[data-habitat]").forEach(card => {
        const saveButton = card.querySelector("[data-save-habitat]");

        if (saveButton) {
            saveButton.addEventListener("click", async event => {
                event.stopPropagation();
                await toggleSavedHabitat(saveButton.dataset.saveHabitat);
            });
        }

        card.addEventListener("click", event => {
            if (event.target.closest("[data-save-habitat]")) return;
            openHabitatDetails(Number(card.dataset.habitat));
        });
    });
}

// ------------------------------
// HABITAT DETAILS
// ------------------------------

function openHabitatDetails(id) {
    const habitat = habitats.find(item => item.id === id);
    if (!habitat) return;

    document.getElementById("habitatDetailImage").src = habitat.image;
    document.getElementById("habitatDetailImage").alt = habitat.name;
    document.getElementById("habitatDetailType").textContent =
        `${habitat.type} ecosystem • ${habitat.location}`;
    document.getElementById("habitatDetailName").textContent = habitat.name;
    document.getElementById("habitatDetailDescription").textContent = habitat.description;
    document.getElementById("habitatDetailClimate").textContent = habitat.climate;
    document.getElementById("habitatDetailVegetation").textContent = habitat.vegetation;
    document.getElementById("habitatDetailThreats").textContent = habitat.threats;
    document.getElementById("habitatDetailImportance").textContent = habitat.importance;

    document.getElementById("habitatDetailConservation").innerHTML =
        habitat.conservation.map(item => `
            <div class="habitat-conservation-item">
                <span class="text-[#b7d3a5]">✳</span>
                <span>${item}</span>
            </div>
        `).join("");

    document.getElementById("habitatSpecies").innerHTML =
        habitat.animals.map(animal => `
            <div class="habitat-species-row">
                <div class="flex justify-between items-center gap-3">
                    <div>
                        <p class="text-gray-200 font-medium">${animal}</p>
                        <p class="text-xs text-gray-500 mt-1">Featured wildlife</p>
                    </div>
                    <a href="explorer.html" class="text-[#b7d3a5] text-sm">Explore ↗</a>
                </div>
            </div>
        `).join("");

    habitatModal.classList.remove("hidden");
    habitatModal.classList.add("flex");
    document.body.style.overflow = "hidden";
}

// ------------------------------
// CLOSE MODAL
// ------------------------------

function closeHabitatDetails() {
    habitatModal.classList.add("hidden");
    habitatModal.classList.remove("flex");
    document.body.style.overflow = "";
}

document.getElementById("habitatModalClose")
    .addEventListener("click", closeHabitatDetails);

habitatModal.addEventListener("click", event => {
    if (event.target === habitatModal) {
        closeHabitatDetails();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeHabitatDetails();
    }
});

// ------------------------------
// SEARCH & FILTER
// ------------------------------

habitatSearch.addEventListener("input", () => {
    habitatState.search = habitatSearch.value;
    renderHabitats();
});

habitatTypeFilter.addEventListener("change", () => {
    habitatState.type = habitatTypeFilter.value;
    renderHabitats();
});

// ------------------------------
// RESET
// ------------------------------

document.getElementById("habitatReset").addEventListener("click", () => {
    habitatState.search = "";
    habitatState.type = "All";

    habitatSearch.value = "";
    habitatTypeFilter.value = "All";

    renderHabitats();
});

// INITIALISE
loadSavedHabitats();

console.log("WildSphere Habitat Explorer initialized.");
