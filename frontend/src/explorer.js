
const species = [
    {
        id: 1, name: "African Lion", scientific: "Panthera leo",
        category: "Mammal", habitat: "Savanna", status: "Vulnerable",
        diet: "Carnivore", tag: "Apex predator",
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=900&q=85",
        description: "Lions are powerful social cats that live in prides. They are apex predators and play an important role in maintaining ecosystem balance.",
        fact: "Lions are the only wild cat species that lives in social groups called prides."
    },
    {
        id: 2, name: "Bengal Tiger", scientific: "Panthera tigris tigris",
        category: "Mammal", habitat: "Forest", status: "Endangered",
        diet: "Carnivore", tag: "Striped hunter",
        image: "https://images.unsplash.com/photo-1561731216-c3a4d994a3f4?auto=format&fit=crop&w=900&q=85",
        description: "Bengal tigers are solitary hunters with distinctive striped coats. They inhabit forests, grasslands and mangrove landscapes.",
        fact: "A tiger's stripe pattern is unique, much like a human fingerprint."
    },
    {
        id: 3, name: "African Elephant", scientific: "Loxodonta africana",
        category: "Mammal", habitat: "Savanna", status: "Endangered",
        diet: "Herbivore", tag: "Gentle giant",
        image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=85",
        description: "African elephants are the largest living land animals. They have complex social structures and help shape their ecosystems.",
        fact: "Elephants can communicate using sounds that travel over long distances."
    },
    {
        id: 4, name: "Red Panda", scientific: "Ailurus fulgens",
        category: "Mammal", habitat: "Forest", status: "Endangered",
        diet: "Omnivore", tag: "Tree climber",
        image: "https://images.unsplash.com/photo-1525857235065-5f7b9b0c3a1a?auto=format&fit=crop&w=900&q=85",
        description: "Red pandas are small arboreal mammals with reddish fur and bushy tails. They spend much of their lives in trees.",
        fact: "Red pandas use their long tails for balance and warmth."
    },
    {
        id: 5, name: "Bald Eagle", scientific: "Haliaeetus leucocephalus",
        category: "Bird", habitat: "Wetland", status: "Least Concern",
        diet: "Carnivore", tag: "Sky hunter",
        image: "https://images.unsplash.com/photo-1611689342806-0863700f3a5d?auto=format&fit=crop&w=900&q=85",
        description: "Bald eagles are large birds of prey that commonly live near lakes, rivers and coastal areas where fish are abundant.",
        fact: "Bald eagles have extremely powerful eyesight."
    },
    {
        id: 6, name: "Green Sea Turtle", scientific: "Chelonia mydas",
        category: "Reptile", habitat: "Ocean", status: "Endangered",
        diet: "Herbivore", tag: "Ocean traveller",
        image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&w=900&q=85",
        description: "Green sea turtles are marine reptiles that travel across oceans and return to nesting beaches to lay eggs.",
        fact: "Adult green sea turtles mainly feed on seagrass and algae."
    },
    {
        id: 7, name: "Polar Bear", scientific: "Ursus maritimus",
        category: "Mammal", habitat: "Arctic", status: "Vulnerable",
        diet: "Carnivore", tag: "Arctic survivor",
        image: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&w=900&q=85",
        description: "Polar bears are powerful Arctic predators adapted to life on sea ice. Their survival is closely linked to the availability of ice.",
        fact: "Polar bears have black skin beneath their fur."
    },
    {
        id: 8, name: "Giraffe", scientific: "Giraffa camelopardalis",
        category: "Mammal", habitat: "Savanna", status: "Vulnerable",
        diet: "Herbivore", tag: "Tallest mammal",
        image: "https://images.unsplash.com/photo-1534567110243-887f6e7e3b9d?auto=format&fit=crop&w=900&q=85",
        description: "Giraffes are tall herbivores with long necks and distinctive coat patterns. They browse leaves from trees and shrubs.",
        fact: "A giraffe's spots help with camouflage and heat regulation."
    },
    {
        id: 9, name: "Gray Wolf", scientific: "Canis lupus",
        category: "Mammal", habitat: "Forest", status: "Least Concern",
        diet: "Carnivore", tag: "Pack animal",
        image: "https://images.unsplash.com/photo-1548095115-45697e52e6e3?auto=format&fit=crop&w=900&q=85",
        description: "Gray wolves are social carnivores that live in family groups and communicate through vocalizations, scent and body language.",
        fact: "Wolf packs are usually family groups."
    },
    {
        id: 10, name: "Snow Leopard", scientific: "Panthera uncia",
        category: "Mammal", habitat: "Arctic", status: "Vulnerable",
        diet: "Carnivore", tag: "Mountain ghost",
        image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=85",
        description: "Snow leopards inhabit rugged mountain terrain in Central and South Asia. Their thick fur and long tails help them survive cold conditions.",
        fact: "Snow leopards use their long tails for balance and warmth."
    },
    {
        id: 11, name: "Blue Whale", scientific: "Balaenoptera musculus",
        category: "Mammal", habitat: "Ocean", status: "Endangered",
        diet: "Carnivore", tag: "Ocean giant",
        image: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=900&q=85",
        description: "Blue whales are enormous marine mammals that feed primarily on tiny krill and migrate through ocean waters.",
        fact: "Blue whales are the largest animals known to have ever lived."
    },
    {
        id: 12, name: "Cheetah", scientific: "Acinonyx jubatus",
        category: "Mammal", habitat: "Grassland", status: "Vulnerable",
        diet: "Carnivore", tag: "Speed specialist",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=85",
        description: "Cheetahs are specialised hunters adapted for rapid acceleration across open landscapes.",
        fact: "Cheetahs use their tail to help steer during high-speed turns."
    },
    {
        id: 13, name: "Giant Panda", scientific: "Ailuropoda melanoleuca",
        category: "Mammal", habitat: "Forest", status: "Vulnerable",
        diet: "Herbivore", tag: "Bamboo specialist",
        image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=900&q=85",
        description: "Giant pandas live in mountainous forests of China and rely heavily on bamboo for food.",
        fact: "Pandas have a specialised wrist bone that functions like a thumb."
    },
    {
        id: 14, name: "Flamingo", scientific: "Phoenicopterus roseus",
        category: "Bird", habitat: "Wetland", status: "Least Concern",
        diet: "Omnivore", tag: "Pink wader",
        image: "https://images.unsplash.com/photo-1497206365908-2b8f8c2f1b9a?auto=format&fit=crop&w=900&q=85",
        description: "Flamingos are wading birds that filter-feed in shallow water. Their pink coloration comes from pigments in their diet.",
        fact: "Flamingos get their pink colour from carotenoid pigments in food."
    },
    {
        id: 15, name: "Komodo Dragon", scientific: "Varanus komodoensis",
        category: "Reptile", habitat: "Grassland", status: "Endangered",
        diet: "Carnivore", tag: "Living dragon",
        image: "https://images.unsplash.com/photo-1531386151447-fd76ad5e8c4f?auto=format&fit=crop&w=900&q=85",
        description: "Komodo dragons are the world's largest living lizards, native to several Indonesian islands.",
        fact: "Komodo dragons have a highly developed sense of smell."
    },
    {
        id: 16, name: "Jaguar", scientific: "Panthera onca",
        category: "Mammal", habitat: "Rainforest", status: "Near Threatened",
        diet: "Carnivore", tag: "Forest predator",
        image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=85",
        description: "Jaguars are powerful cats found in the Americas. They are excellent swimmers and hunt a wide variety of prey.",
        fact: "Jaguars have one of the strongest bites among big cats."
    },
    {
        id: 17, name: "Macaw", scientific: "Ara macao",
        category: "Bird", habitat: "Rainforest", status: "Least Concern",
        diet: "Omnivore", tag: "Colourful parrot",
        image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=900&q=85",
        description: "Macaws are colourful parrots of Central and South American forests. They have strong beaks and are intelligent social birds.",
        fact: "Macaws use their strong beaks to crack hard nuts and seeds."
    },
    {
        id: 18, name: "Hippopotamus", scientific: "Hippopotamus amphibius",
        category: "Mammal", habitat: "Wetland", status: "Vulnerable",
        diet: "Herbivore", tag: "River giant",
        image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=85",
        description: "Hippos spend much of the day in water to keep cool and emerge at night to graze.",
        fact: "Hippos can close their nostrils while submerged."
    },
    {
        id: 19, name: "Meerkat", scientific: "Suricata suricatta",
        category: "Mammal", habitat: "Desert", status: "Least Concern",
        diet: "Omnivore", tag: "Desert sentry",
        image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=85",
        description: "Meerkats are social mammals living in groups in arid regions. They take turns watching for predators while others forage.",
        fact: "Meerkat groups have sentries that warn others of danger."
    },
    {
        id: 20, name: "Penguin", scientific: "Spheniscidae",
        category: "Bird", habitat: "Arctic", status: "Near Threatened",
        diet: "Carnivore", tag: "Ocean swimmer",
        image: "https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?auto=format&fit=crop&w=900&q=85",
        description: "Penguins are flightless seabirds adapted for swimming. Many species live in the Southern Hemisphere.",
        fact: "Penguins use their wings as flippers to propel themselves through water."
    },
    {
        id: 21, name: "Orangutan", scientific: "Pongo pygmaeus",
        category: "Mammal", habitat: "Rainforest", status: "Critically Endangered",
        diet: "Omnivore", tag: "Forest thinker",
        image: "https://images.unsplash.com/photo-1603481546238-487240415921?auto=format&fit=crop&w=900&q=85",
        description: "Orangutans are highly intelligent great apes that spend much of their lives in trees in Southeast Asian rainforests.",
        fact: "Orangutans are known to use tools in the wild."
    },
    {
        id: 22, name: "Rhinoceros", scientific: "Rhinocerotidae",
        category: "Mammal", habitat: "Grassland", status: "Critically Endangered",
        diet: "Herbivore", tag: "Armoured herbivore",
        image: "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=900&q=85",
        description: "Rhinoceroses are large herbivores with thick skin and one or two horns depending on the species.",
        fact: "Rhinos have poor eyesight but strong hearing and smell."
    },
    {
        id: 23, name: "Great White Shark", scientific: "Carcharodon carcharias",
        category: "Fish", habitat: "Ocean", status: "Vulnerable",
        diet: "Carnivore", tag: "Ocean predator",
        image: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=900&q=85",
        description: "Great white sharks are large predatory fish found in coastal and offshore waters around the world.",
        fact: "Sharks have multiple rows of teeth that can be replaced throughout life."
    },
    {
        id: 24, name: "Poison Dart Frog", scientific: "Dendrobatidae",
        category: "Amphibian", habitat: "Rainforest", status: "Vulnerable",
        diet: "Insectivore", tag: "Tiny & toxic",
        image: "https://images.unsplash.com/photo-1559253664-ca249d4608c6?auto=format&fit=crop&w=900&q=85",
        description: "Poison dart frogs are small, colourful amphibians found in tropical forests. Some species possess toxins in their skin.",
        fact: "Their bright colours can warn predators about toxicity."
    },
    {
        id: 25, name: "Ostrich", scientific: "Struthio camelus",
        category: "Bird", habitat: "Savanna", status: "Least Concern",
        diet: "Omnivore", tag: "Running bird",
        image: "https://images.unsplash.com/photo-1558030089-02f9a6a6f1a3?auto=format&fit=crop&w=900&q=85",
        description: "Ostriches are the world's largest living birds. They cannot fly but are adapted for fast running across open terrain.",
        fact: "Ostriches have two toes on each foot, unlike most birds."
    },
    {
        id: 26, name: "Dolphin", scientific: "Delphinidae",
        category: "Mammal", habitat: "Ocean", status: "Least Concern",
        diet: "Carnivore", tag: "Marine intelligence",
        image: "https://images.unsplash.com/photo-1607153333879-c174d265f1d2?auto=format&fit=crop&w=900&q=85",
        description: "Dolphins are intelligent marine mammals that use echolocation, communicate through sounds and often live in social groups.",
        fact: "Dolphins use echolocation to locate objects underwater."
    },
    {
        id: 27, name: "Pangolin", scientific: "Manis",
        category: "Mammal", habitat: "Forest", status: "Critically Endangered",
        diet: "Insectivore", tag: "Scaled mammal",
        image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=85",
        description: "Pangolins are mammals covered in protective keratin scales. They feed mainly on ants and termites.",
        fact: "Pangolins are the only mammals with large protective keratin scales."
    },
    {
        id: 28, name: "Snowy Owl", scientific: "Bubo scandiacus",
        category: "Bird", habitat: "Arctic", status: "Vulnerable",
        diet: "Carnivore", tag: "Polar hunter",
        image: "https://images.unsplash.com/photo-1549608276-5786777e8e6a?auto=format&fit=crop&w=900&q=85",
        description: "Snowy owls are Arctic birds with thick plumage and excellent hearing and eyesight for hunting in open landscapes.",
        fact: "Snowy owls can remain active during Arctic daylight."
    },
    {
        id: 29, name: "Fennec Fox", scientific: "Vulpes zerda",
        category: "Mammal", habitat: "Desert", status: "Least Concern",
        diet: "Omnivore", tag: "Desert specialist",
        image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=900&q=85",
        description: "Fennec foxes are small desert foxes with exceptionally large ears that help dissipate heat.",
        fact: "Their large ears help them hear prey underground and lose body heat."
    },
    {
        id: 30, name: "Axolotl", scientific: "Ambystoma mexicanum",
        category: "Amphibian", habitat: "Wetland", status: "Critically Endangered",
        diet: "Carnivore", tag: "Regeneration expert",
        image: "https://images.unsplash.com/photo-1559253664-ca249d4608c6?auto=format&fit=crop&w=900&q=85",
        description: "Axolotls are aquatic salamanders native to lakes in Mexico. They are famous for their ability to regenerate body parts.",
        fact: "Axolotls can regenerate limbs and several other tissues."
    }
];

// ------------------------------
// APPLICATION STATE
// ------------------------------

const state = {
    search: "",
    category: "All",
    habitat: "All",
    status: "All",
    sort: "default",
    favoritesOnly: false,
    page: 1,
    perPage: 9,
    favorites: JSON.parse(localStorage.getItem("wildsphere-favorites") || "[]")
};

// ------------------------------
// DOM ELEMENTS
// ------------------------------

const grid = document.getElementById("explorerGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const habitatFilter = document.getElementById("habitatFilter");
const statusFilter = document.getElementById("statusFilter");
const sortFilter = document.getElementById("sortFilter");
const favoritesToggle = document.getElementById("favoritesToggle");
const pagination = document.getElementById("pagination");
const emptyState = document.getElementById("emptyState");

// ------------------------------
// FILTERING & SORTING
// ------------------------------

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

        const matchesStatus =
            state.status === "All" || animal.status === state.status;

        const matchesFavorite =
            !state.favoritesOnly || state.favorites.includes(animal.id);

        return matchesSearch && matchesCategory &&
            matchesHabitat && matchesStatus && matchesFavorite;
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
            openDetails(Number(button.dataset.detail));
        });
    });

    document.querySelectorAll("[data-favorite]").forEach(button => {
        button.addEventListener("click", () => {
            toggleFavorite(Number(button.dataset.favorite));
        });
    });
}

// ------------------------------
// FAVORITES
// ------------------------------

function toggleFavorite(id) {
    if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter(fav => fav !== id);
    } else {
        state.favorites.push(id);
    }

    localStorage.setItem("wildsphere-favorites", JSON.stringify(state.favorites));
    render();

    if (state.currentDetail === id) {
        updateModalFavoriteButton(id);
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

function openDetails(id) {
    const animal = species.find(item => item.id === id);
    if (!animal) return;

    state.currentDetail = id;

    document.getElementById("detailImage").src = animal.image;
    document.getElementById("detailImage").alt = animal.name;
    document.getElementById("detailCategory").textContent = animal.category;
    document.getElementById("detailName").textContent = animal.name;
    document.getElementById("detailScientific").textContent = animal.scientific;
    document.getElementById("detailDescription").textContent = animal.description;
    document.getElementById("detailHabitat").textContent = animal.habitat;
    document.getElementById("detailStatus").textContent = animal.status;
    document.getElementById("detailDiet").textContent = animal.diet;
    document.getElementById("detailFact").textContent = animal.fact;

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
    state.status = "All";
    state.sort = "default";
    state.favoritesOnly = false;
    state.page = 1;

    searchInput.value = "";
    categoryFilter.value = "All";
    habitatFilter.value = "All";
    statusFilter.value = "All";
    sortFilter.value = "default";

    favoritesToggle.textContent = "♡ Show favorites only";
    favoritesToggle.classList.remove("border-[#b7d3a5]");

    render();
}

document.getElementById("resetFilters").addEventListener("click", resetAll);
document.getElementById("emptyReset").addEventListener("click", resetAll);

// Initial application start
render();

console.log("WildSphere Animal Explorer initialized.");
