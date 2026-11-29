
const extinctSpecies = [
    {
        id: 1,
        name: "Dodo",
        scientificName: "Raphus cucullatus",
        period: "Historical",
        lastKnownDate: "Late 17th century (commonly dated to 1681)",
        range: "Mauritius, Indian Ocean",
        cause: "Invasive species",
        image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1200&q=85",
        story: "The dodo was a flightless bird native to Mauritius. Living in an island environment with few mammalian predators, it evolved a ground-dwelling lifestyle. European arrival brought new pressures to its habitat and survival.",
        reasons: "The dodo's disappearance is associated with human exploitation, habitat disturbance and introduced animals that affected eggs and nesting sites. The exact contribution of each factor remains debated.",
        role: "As part of its island ecosystem, the dodo may have contributed to seed dispersal and nutrient cycling. The full extent of its ecological role is still being studied.",
        lesson: "Island species can be especially vulnerable to introduced predators, habitat changes and human activity. Prevention of invasive species is a major conservation priority."
    },
    {
        id: 2,
        name: "Thylacine",
        scientificName: "Thylacinus cynocephalus",
        period: "Historical",
        lastKnownDate: "1936",
        range: "Tasmania, Australia and formerly mainland Australia",
        cause: "Human hunting",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=85",
        story: "The thylacine, also known as the Tasmanian tiger, was a carnivorous marsupial with distinctive stripes across its back. It was once found across parts of Australia and New Guinea, but survived into modern times primarily in Tasmania.",
        reasons: "Intensive hunting, habitat changes, competition and other pressures contributed to its decline. Government bounty schemes played a significant role in the final decline in Tasmania.",
        role: "As a carnivorous marsupial, the thylacine occupied a predator role in its ecosystem and may have influenced the populations and behaviour of other animals.",
        lesson: "Persecution of wildlife based on fear or conflict can drive populations toward extinction. Evidence-based coexistence and protection are important."
    },
    {
        id: 3,
        name: "Woolly Mammoth",
        scientificName: "Mammuthus primigenius",
        period: "Prehistoric",
        lastKnownDate: "Approximately 4,000 years ago for the last isolated populations",
        range: "Northern Eurasia and North America",
        cause: "Climate change",
        image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1200&q=85",
        story: "The woolly mammoth was a large Ice Age relative of modern elephants. It had thick fur, a layer of fat and long curved tusks that helped it survive cold environments. Some populations survived long after the Ice Age mainland populations disappeared.",
        reasons: "Warming climate transformed cold grassland environments. Human hunting and other pressures may also have contributed to the decline of different populations.",
        role: "Large herbivores can shape vegetation, disperse seeds and influence nutrient cycling. Mammoths may have helped maintain open grassland ecosystems.",
        lesson: "Species facing rapid environmental change may have limited time to adapt. Protecting habitat connectivity and reducing human pressures can improve wildlife resilience."
    },
    {
        id: 4,
        name: "Great Auk",
        scientificName: "Pinguinus impennis",
        period: "Historical",
        lastKnownDate: "1844",
        range: "North Atlantic islands and coastal regions",
        cause: "Human hunting",
        image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1200&q=85",
        story: "The great auk was a large flightless seabird of the North Atlantic. It was adapted for swimming and diving, but its inability to fly made it vulnerable when humans reached its breeding colonies.",
        reasons: "People hunted great auks for meat, feathers, oil and other uses. Their eggs were also collected. As populations declined, pressure on the remaining breeding colonies intensified.",
        role: "The great auk was part of North Atlantic marine food webs and consumed fish and other prey while serving as prey for some predators.",
        lesson: "Concentrated breeding colonies can be vulnerable to exploitation. Protection must begin before a species becomes extremely rare."
    },
    {
        id: 5,
        name: "Passenger Pigeon",
        scientificName: "Ectopistes migratorius",
        period: "Historical",
        lastKnownDate: "1914",
        range: "Eastern and central North America",
        cause: "Human hunting",
        image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1200&q=85",
        story: "The passenger pigeon was once one of the most abundant birds in North America. Its immense flocks were famous for darkening the sky. Despite its extraordinary abundance, the species declined rapidly during the 19th century.",
        reasons: "Commercial hunting on a massive scale and habitat destruction contributed to its collapse. Its social breeding behaviour may have made successful reproduction difficult as numbers declined.",
        role: "Passenger pigeons consumed large quantities of seeds and nuts and influenced forest dynamics. Their movement and feeding behaviour affected the ecosystems they occupied.",
        lesson: "Abundance is not a guarantee of safety. Wildlife populations can collapse quickly when exploitation is intense and habitat is lost."
    },
    {
        id: 6,
        name: "Quagga",
        scientificName: "Equus quagga quagga",
        period: "Historical",
        lastKnownDate: "1883",
        range: "South African grasslands",
        cause: "Human hunting",
        image: "https://images.unsplash.com/photo-1535338454770-8be55e8f6c7?auto=format&fit=crop&w=1200&q=85",
        story: "The quagga was a plains zebra population or subspecies known for its distinctive pattern: stripes were prominent on the front of its body and faded toward the rear. It lived in parts of South Africa.",
        reasons: "The quagga was heavily hunted for meat and hides and was also affected by competition with domestic livestock and changes to its grassland habitat.",
        role: "As a grazing herbivore, it helped shape grassland vegetation and participated in nutrient cycling and prey relationships.",
        lesson: "Protecting large herbivores requires habitat management, responsible land use and sustainable coexistence with farming communities."
    },
    {
        id: 7,
        name: "Steller's Sea Cow",
        scientificName: "Hydrodamalis gigas",
        period: "Historical",
        lastKnownDate: "1768",
        range: "Bering Sea, especially near the Commander Islands",
        cause: "Human hunting",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85",
        story: "Steller's sea cow was a giant marine mammal related to manatees and dugongs. It lived in cold waters and fed mainly on kelp and other marine vegetation. It was discovered by European naturalists in the 18th century and disappeared soon afterward.",
        reasons: "Intensive hunting for meat, fat and other resources rapidly reduced its population. Its limited range made it particularly vulnerable to exploitation.",
        role: "As a large herbivore, it consumed marine vegetation and may have influenced kelp ecosystems through grazing.",
        lesson: "Species with small geographic ranges can be rapidly lost when exploitation begins. Early protective measures are critical."
    },
    {
        id: 8,
        name: "Irish Elk",
        scientificName: "Megaloceros giganteus",
        period: "Prehistoric",
        lastKnownDate: "Around 7,700 years ago",
        range: "Europe and parts of northern Asia",
        cause: "Climate change",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85",
        story: "The Irish elk was a giant deer famous for its enormous antlers. Despite its common name, it lived across a broad region of Eurasia and was not restricted to Ireland.",
        reasons: "Environmental changes after the Ice Age altered vegetation and habitat. Climate, food availability and other ecological factors likely influenced its disappearance; explanations remain a topic of research.",
        role: "As a large herbivore, it would have influenced vegetation through grazing and browsing and contributed to ecosystem nutrient cycling.",
        lesson: "Extinction often has multiple interacting causes. Conservation assessments should consider habitat, climate, food availability and population pressures together."
    },
    {
        id: 9,
        name: "Caribbean Monk Seal",
        scientificName: "Neomonachus tropicalis",
        period: "Modern",
        lastKnownDate: "Last confirmed records in the 20th century; declared extinct in 2008",
        range: "Caribbean Sea and Gulf of Mexico",
        cause: "Human hunting",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85",
        story: "The Caribbean monk seal was a marine mammal that lived in warm waters of the Caribbean and Gulf of Mexico. It was historically hunted for oil, skins and other products.",
        reasons: "Overhunting, disturbance and competition with fishing activities contributed to its decline. Its disappearance was officially recognised after extensive searches failed to confirm surviving populations.",
        role: "As a marine predator, it was part of coastal and marine food webs and contributed to ecosystem interactions.",
        lesson: "Species monitoring and timely protection are important. Once populations become extremely small and sightings are rare, confirming survival can be difficult."
    },
    {
        id: 10,
        name: "Golden Toad",
        scientificName: "Incilius periglenes",
        period: "Modern",
        lastKnownDate: "Last observed in 1989",
        range: "Monteverde cloud forest, Costa Rica",
        cause: "Multiple factors",
        image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=1200&q=85",
        story: "The golden toad was a small amphibian known for its striking orange colour. It lived in a limited area of Costa Rica's cloud forest and became famous as an example of a species disappearing despite its protected habitat.",
        reasons: "Its disappearance may have involved climate-related changes, disease and other ecological pressures. The precise causes remain uncertain and are still discussed by scientists.",
        role: "Amphibians can act as both predators and prey and are important components of food webs. They may also serve as indicators of environmental change.",
        lesson: "Protecting habitat alone may not be enough. Conservation also requires disease monitoring, climate research and monitoring of small or specialised populations."
    }
];

// ------------------------------
// TIMELINE DATA
// ------------------------------

const extinctionTimeline = [
    {
        date: "Around 10,000+ years ago",
        title: "End of the Ice Age",
        description: "Climate shifts transformed habitats and contributed to changes in many large animal populations."
    },
    {
        date: "17th–18th centuries",
        title: "Island species decline",
        description: "Human arrival, introduced animals and habitat disruption affected vulnerable island wildlife."
    },
    {
        date: "19th century",
        title: "Industrial exploitation",
        description: "Commercial hunting and habitat conversion accelerated the decline of many species."
    },
    {
        date: "20th century onward",
        title: "Conservation era",
        description: "Scientific monitoring, protected areas and conservation laws developed in response to biodiversity loss."
    }
];

// ------------------------------
// STATE
// ------------------------------

const extinctState = {
    search: "",
    period: "All",
    cause: "All"
};

// ------------------------------
// ELEMENTS
// ------------------------------

const extinctGrid = document.getElementById("extinctGrid");
const extinctSearch = document.getElementById("extinctSearch");
const periodFilter = document.getElementById("periodFilter");
const causeFilter = document.getElementById("causeFilter");
const extinctEmpty = document.getElementById("extinctEmpty");
const extinctResultCount = document.getElementById("extinctResultCount");
const extinctModal = document.getElementById("extinctModal");

// ------------------------------
// RENDER TIMELINE
// ------------------------------

function renderExtinctionTimeline() {
    const container = document.getElementById("extinctionTimeline");

    container.innerHTML = extinctionTimeline.map(item => `
        <article class="timeline-card">
            <p class="timeline-date">${item.date}</p>
            <h3 class="timeline-title">${item.title}</h3>
            <p class="timeline-description">${item.description}</p>
        </article>
    `).join("");
}

// ------------------------------
// FILTER
// ------------------------------

function getFilteredExtinctSpecies() {
    return extinctSpecies.filter(species => {
        const search = extinctState.search.toLowerCase();

        const text = [
            species.name,
            species.scientificName,
            species.period,
            species.lastKnownDate,
            species.range,
            species.cause,
            species.story,
            species.reasons,
            species.role
        ].join(" ").toLowerCase();

        const matchesSearch = text.includes(search);
        const matchesPeriod =
            extinctState.period === "All" || species.period === extinctState.period;
        const matchesCause =
            extinctState.cause === "All" || species.cause === extinctState.cause;

        return matchesSearch && matchesPeriod && matchesCause;
    });
}

// ------------------------------
// CARD
// ------------------------------

function renderExtinctCard(species) {
    return `
        <article class="extinct-card" data-extinct-id="${species.id}">
            <img
                class="extinct-card-image"
                src="${species.image}"
                alt="${species.name}"
                loading="lazy"
            >

            <div class="extinct-card-overlay"></div>

            <div class="extinct-card-content">
                <span class="extinct-period-pill mb-4">${species.period}</span>

                <h2 class="text-3xl serif mb-2">${species.name}</h2>

                <p class="text-sm italic text-gray-300 mb-3">${species.scientificName}</p>

                <p class="text-sm text-gray-300 mb-4">
                    ${species.range}
                </p>

                <span class="extinct-cause-tag">${species.cause}</span>

                <div class="habitat-action">
                    <span>Discover its story</span>
                    <span>↗</span>
                </div>
            </div>
        </article>
    `;
}

// ------------------------------
// RENDER SPECIES
// ------------------------------

function renderExtinctSpecies() {
    const filtered = getFilteredExtinctSpecies();

    extinctGrid.innerHTML = filtered.map(renderExtinctCard).join("");

    extinctResultCount.textContent =
        `Showing ${filtered.length} of ${extinctSpecies.length} species`;

    extinctEmpty.classList.toggle("hidden", filtered.length > 0);
    extinctGrid.classList.toggle("hidden", filtered.length === 0);

    document.querySelectorAll("[data-extinct-id]").forEach(card => {
        card.addEventListener("click", () => {
            openExtinctDetails(Number(card.dataset.extinctId));
        });
    });
}

// ------------------------------
// DETAILS MODAL
// ------------------------------

function openExtinctDetails(id) {
    const species = extinctSpecies.find(item => item.id === id);
    if (!species) return;

    document.getElementById("extinctDetailImage").src = species.image;
    document.getElementById("extinctDetailImage").alt = species.name;

    document.getElementById("extinctDetailPeriod").textContent =
        `${species.period} • ${species.range}`;

    document.getElementById("extinctDetailName").textContent = species.name;
    document.getElementById("extinctDetailScientific").textContent = species.scientificName;
    document.getElementById("extinctDetailDate").textContent = species.lastKnownDate;
    document.getElementById("extinctDetailRange").textContent = species.range;
    document.getElementById("extinctDetailCause").textContent = species.cause;
    document.getElementById("extinctDetailStory").textContent = species.story;
    document.getElementById("extinctDetailReasons").textContent = species.reasons;
    document.getElementById("extinctDetailRole").textContent = species.role;
    document.getElementById("extinctDetailLesson").textContent = species.lesson;

    extinctModal.classList.remove("hidden");
    extinctModal.classList.add("flex");
    document.body.style.overflow = "hidden";
}

// ------------------------------
// CLOSE MODAL
// ------------------------------

function closeExtinctDetails() {
    extinctModal.classList.add("hidden");
    extinctModal.classList.remove("flex");
    document.body.style.overflow = "";
}

document.getElementById("extinctModalClose")
    .addEventListener("click", closeExtinctDetails);

extinctModal.addEventListener("click", event => {
    if (event.target === extinctModal) {
        closeExtinctDetails();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeExtinctDetails();
    }
});

// ------------------------------
// SEARCH
// ------------------------------

extinctSearch.addEventListener("input", () => {
    extinctState.search = extinctSearch.value;
    renderExtinctSpecies();
});

// ------------------------------
// FILTERS
// ------------------------------

periodFilter.addEventListener("change", () => {
    extinctState.period = periodFilter.value;
    renderExtinctSpecies();
});

causeFilter.addEventListener("change", () => {
    extinctState.cause = causeFilter.value;
    renderExtinctSpecies();
});

// ------------------------------
// RESET
// ------------------------------

function resetExtinctFilters() {
    extinctState.search = "";
    extinctState.period = "All";
    extinctState.cause = "All";

    extinctSearch.value = "";
    periodFilter.value = "All";
    causeFilter.value = "All";

    renderExtinctSpecies();
}

document.getElementById("extinctReset")
    .addEventListener("click", resetExtinctFilters);

document.getElementById("extinctEmptyReset")
    .addEventListener("click", resetExtinctFilters);

// ------------------------------
// INITIALIZE
// ------------------------------

renderExtinctionTimeline();
renderExtinctSpecies();

console.log("WildSphere Extinct Species Explorer initialized.");
