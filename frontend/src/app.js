
const animals = [
    {
        name: "African Lion",
        category: "Mammal",
        scientific: "Panthera leo",
        habitat: "African Savanna",
        status: "Vulnerable",
        description: "Known as the king of the savanna, lions are social big cats that live in prides. They are the only cats that regularly live in large social groups.",
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=900&q=85",
        tag: "Iconic predator"
    },
    {
        name: "Bengal Tiger",
        category: "Mammal",
        scientific: "Panthera tigris tigris",
        habitat: "Tropical Forest",
        status: "Endangered",
        description: "Bengal tigers are powerful solitary predators. Their unique striped coats help them blend into vegetation, and no two tigers have exactly the same stripe pattern.",
        image: "https://images.unsplash.com/photo-1561731216-c3a4d994a3f4?auto=format&fit=crop&w=900&q=85",
        tag: "Stealth & strength"
    },
    {
        name: "African Elephant",
        category: "Mammal",
        scientific: "Loxodonta africana",
        habitat: "Savanna & Forest",
        status: "Endangered",
        description: "African elephants are the largest land animals on Earth. They are highly intelligent, have complex social relationships and play an important role in shaping ecosystems.",
        image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=85",
        tag: "Gentle giant"
    },
    {
        name: "Red Panda",
        category: "Mammal",
        scientific: "Ailurus fulgens",
        habitat: "Eastern Himalayas",
        status: "Endangered",
        description: "Red pandas are small tree-dwelling mammals with reddish fur and bushy tails. They spend much of their time in trees and mainly feed on bamboo.",
        image: "https://images.unsplash.com/photo-1525857235065-5f7b9b0c3a1a?auto=format&fit=crop&w=900&q=85",
        tag: "Forest climber"
    },
    {
        name: "Bald Eagle",
        category: "Bird",
        scientific: "Haliaeetus leucocephalus",
        habitat: "Lakes & Coastal Areas",
        status: "Least Concern",
        description: "Bald eagles are impressive birds of prey with powerful talons and exceptional eyesight. They are commonly associated with waterways where they hunt fish.",
        image: "https://images.unsplash.com/photo-1611689342806-0863700f3a5d?auto=format&fit=crop&w=900&q=85",
        tag: "Master of flight"
    },
    {
        name: "Green Sea Turtle",
        category: "Reptile",
        scientific: "Chelonia mydas",
        habitat: "Tropical Oceans",
        status: "Endangered",
        description: "Green sea turtles are marine reptiles that migrate long distances between feeding grounds and nesting beaches. Healthy seagrass ecosystems are vital to their survival.",
        image: "https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&w=900&q=85",
        tag: "Ocean traveller"
    },

    {
        name: "Snow Leopard",
        category: "Mammal",
        scientific: "Panthera uncia",
        habitat: "Central Asian Mountains",
        status: "Vulnerable",
        description: "Snow leopards are elusive mountain cats adapted to cold, rugged terrain. Their thick fur, wide paws and long tails help them survive in high-altitude habitats.",
        image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=85",
        tag: "Mountain ghost"
    },
    {
        name: "Polar Bear",
        category: "Mammal",
        scientific: "Ursus maritimus",
        habitat: "Arctic Sea Ice",
        status: "Vulnerable",
        description: "Polar bears are powerful Arctic predators that depend on sea ice to hunt seals. Rapid warming and shrinking ice are major threats to their survival.",
        image: "https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&w=900&q=85",
        tag: "Arctic survivor"
    },
    {
        name: "Giraffe",
        category: "Mammal",
        scientific: "Giraffa camelopardalis",
        habitat: "African Savanna",
        status: "Vulnerable",
        description: "Giraffes are the tallest land animals. Their long necks help them reach leaves high in trees, while their unique coat patterns help identify individuals.",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=85",
        tag: "Towering herbivore"
    },
    {
        name: "Emperor Penguin",
        category: "Bird",
        scientific: "Aptenodytes forsteri",
        habitat: "Antarctic Ice",
        status: "Near Threatened",
        description: "Emperor penguins are the largest penguin species. They breed during the Antarctic winter and rely on stable sea ice for their life cycle.",
        image: "https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?auto=format&fit=crop&w=900&q=85",
        tag: "Ice specialist"
    },
    {
        name: "Saltwater Crocodile",
        category: "Reptile",
        scientific: "Crocodylus porosus",
        habitat: "Mangroves & Estuaries",
        status: "Least Concern",
        description: "Saltwater crocodiles are the largest living reptiles. They inhabit coastal wetlands, rivers and estuaries and are important apex predators.",
        image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=900&q=85",
        tag: "Ancient predator"
    },
    {
        name: "Orangutan",
        category: "Mammal",
        scientific: "Pongo",
        habitat: "Southeast Asian Rainforests",
        status: "Critically Endangered",
        description: "Orangutans are highly intelligent great apes that spend much of their lives in trees. Habitat loss from forest conversion is a major threat to wild populations.",
        image: "https://images.unsplash.com/photo-1564315368635-8e6e3f1d0c3a?auto=format&fit=crop&w=900&q=85",
        tag: "Forest intelligence"
    }

];

const animalGrid = document.getElementById("animalGrid");
const animalSearch = document.getElementById("animalSearch");
const noAnimals = document.getElementById("noAnimals");
const filterButtons = document.querySelectorAll(".filter-btn");

let activeFilter = "All";

if (animalGrid) {

function createAnimalCard(animal, index) {
    return `
        <article class="animal-card group" style="animation-delay:${index * 80}ms">
            <div class="relative overflow-hidden">
                <img
                    src="${animal.image}"
                    alt="${animal.name}"
                    class="animal-image"
                    loading="lazy"
                >

                <span class="absolute top-4 left-4 glass rounded-full px-3 py-1.5 text-xs">
                    ${animal.tag}
                </span>

                <span class="absolute top-4 right-4 bg-black/60 backdrop-blur rounded-full px-3 py-1.5 text-xs">
                    ${animal.status}
                </span>
            </div>

            <div class="p-6">
                <p class="text-[#a5c89b] text-xs uppercase tracking-widest mb-2">
                    ${animal.category} · ${animal.scientific}
                </p>

                <h3 class="text-2xl serif mb-3">
                    ${animal.name}
                </h3>

                <p class="text-gray-400 text-sm leading-6 mb-5">
                    ${animal.description.substring(0, 115)}...
                </p>

                <div class="flex items-center justify-between border-t border-white/5 pt-4">
                    <div>
                        <p class="text-xs text-gray-500 mb-1">Natural habitat</p>
                        <p class="text-sm text-gray-300">${animal.habitat}</p>
                    </div>

                    <button
                        class="animal-details-btn w-10 h-10 rounded-full border border-white/10 hover:border-[#a5c89b] hover:bg-[#a5c89b]/10 transition flex items-center justify-center"
                        data-name="${animal.name}"
                        aria-label="View details about ${animal.name}"
                    >
                        ↗
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderAnimals() {
    const searchTerm = animalSearch.value.toLowerCase().trim();

    const filteredAnimals = animals.filter(animal => {
        const matchesFilter =
            activeFilter === "All" || animal.category === activeFilter;

        const matchesSearch =
            animal.name.toLowerCase().includes(searchTerm) ||
            animal.scientific.toLowerCase().includes(searchTerm) ||
            animal.habitat.toLowerCase().includes(searchTerm) ||
            animal.category.toLowerCase().includes(searchTerm) ||
            animal.status.toLowerCase().includes(searchTerm);

        return matchesFilter && matchesSearch;
    });

    animalGrid.innerHTML = filteredAnimals
        .map((animal, index) => createAnimalCard(animal, index))
        .join("");

    noAnimals.classList.toggle("hidden", filteredAnimals.length !== 0);

    document.querySelectorAll(".animal-details-btn").forEach(button => {
        button.addEventListener("click", () => {
            openAnimalModal(button.dataset.name);
        });
    });
}

function openAnimalModal(name) {
    const animal = animals.find(item => item.name === name);

    if (!animal) return;

    document.getElementById("modalImage").src = animal.image;
    document.getElementById("modalImage").alt = animal.name;
    document.getElementById("modalCategory").textContent =
        `${animal.category} · ${animal.scientific}`;
    document.getElementById("modalName").textContent = animal.name;
    document.getElementById("modalDescription").textContent = animal.description;
    document.getElementById("modalHabitat").textContent = animal.habitat;
    document.getElementById("modalStatus").textContent = animal.status;

    const modal = document.getElementById("animalModal");

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
}

function closeAnimalModal() {
    const modal = document.getElementById("animalModal");

    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
}

animalSearch.addEventListener("input", renderAnimals);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove(
                "bg-[#b7d3a5]",
                "text-[#102016]",
                "border-[#b7d3a5]"
            );

            btn.classList.add("border-white/10", "text-gray-300");
        });

        button.classList.add(
            "bg-[#b7d3a5]",
            "text-[#102016]",
            "border-[#b7d3a5]"
        );

        button.classList.remove("border-white/10", "text-gray-300");

        renderAnimals();
    });
});

document.getElementById("closeModal").addEventListener("click", closeAnimalModal);

document.getElementById("animalModal").addEventListener("click", event => {
    if (event.target.id === "animalModal") {
        closeAnimalModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeAnimalModal();
    }
});

// Initial render only when the animal grid exists on this page.
renderAnimals();
}

// Mobile navigation
const menuButton = document.getElementById("menuButton");
const mobileMenu = document.getElementById("mobileMenu");

if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", () => {
        mobileMenu.classList.toggle("open");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("open");
        });
    });
}

// Toast messages
function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.remove("hidden");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.add("hidden");
    }, 3000);
}

// Placeholder actions until we build real quiz and extinct species pages
const quizButton = document.getElementById("quizButton");

if (quizButton) {
    quizButton.addEventListener("click", () => {
        window.location.href = "learning.html";
    });
}

const extinctButton = document.getElementById("extinctButton");

if (extinctButton) {
    extinctButton.addEventListener("click", () => {
        window.location.href = "extinct.html";
    });
}

console.log("WildSphere frontend loaded successfully.");
