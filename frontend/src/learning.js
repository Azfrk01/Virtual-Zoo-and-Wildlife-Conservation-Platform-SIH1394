
/* =========================================
   WILDSphere LEARNING CENTER
========================================= */

// -----------------------------------------
// LEARNING CONTENT
// -----------------------------------------

const learningContent = [
    {
        id: 1,
        category: "Wildlife",
        title: "How animals adapt to their environment",
        image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=85",
        description: "Discover how animals develop physical and behavioral adaptations that help them survive in different environments.",
        facts: [
            "Adaptations may be physical, behavioral or physiological.",
            "Camouflage can help animals avoid predators or approach prey.",
            "Adaptations are shaped across generations through evolutionary processes."
        ]
    },
    {
        id: 2,
        category: "Wildlife",
        title: "The world of predators",
        image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=85",
        description: "Understand the role of predators and why they are important in maintaining ecological balance.",
        facts: [
            "Predators can influence prey population behavior.",
            "Predation is part of natural food-web relationships.",
            "Predators may indirectly affect vegetation and ecosystem structure."
        ]
    },
    {
        id: 3,
        category: "Wildlife",
        title: "Animal communication",
        image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1000&q=85",
        description: "Animals use sounds, visual signals, chemical cues and movement to communicate.",
        facts: [
            "Birds use calls and songs for different purposes.",
            "Many mammals use scent signals.",
            "Communication can help with mating, warnings and social coordination."
        ]
    },
    {
        id: 4,
        category: "Wildlife",
        title: "Migration: journeys across the planet",
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=85",
        description: "Explore why animals migrate and how they navigate long journeys across land, sea and sky.",
        facts: [
            "Migration can be linked to food, breeding and seasonal conditions.",
            "Some animals travel thousands of kilometres.",
            "Migratory routes may depend on environmental cues."
        ]
    },
    {
        id: 5,
        category: "Habitats",
        title: "Life in the rainforest",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85",
        description: "Explore rainforest layers, biodiversity and the relationships between species in tropical forests.",
        facts: [
            "Rainforests contain multiple vegetation layers.",
            "They support a large diversity of species.",
            "Deforestation can fragment habitats and affect biodiversity."
        ]
    },
    {
        id: 6,
        category: "Habitats",
        title: "The secrets of the ocean",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85",
        description: "Learn about marine habitats, ocean food webs and the diversity of life beneath the surface.",
        facts: [
            "Oceans contain a wide variety of habitats.",
            "Marine food webs connect many different organisms.",
            "Ocean conditions influence climate and life on Earth."
        ]
    },
    {
        id: 7,
        category: "Habitats",
        title: "Surviving the desert",
        image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85",
        description: "Discover how organisms survive in environments with limited water and extreme temperatures.",
        facts: [
            "Some desert animals are active mainly at night.",
            "Many desert plants have water-conserving adaptations.",
            "Deserts can experience large temperature changes."
        ]
    },
    {
        id: 8,
        category: "Habitats",
        title: "Life in the Arctic",
        image: "https://images.unsplash.com/photo-1517783999520-f068d743e0a1?auto=format&fit=crop&w=1000&q=85",
        description: "Explore cold ecosystems and the adaptations that allow animals to survive extreme conditions.",
        facts: [
            "Insulation helps many animals conserve body heat.",
            "Seasonal changes influence food availability.",
            "Climate change affects Arctic ecosystems."
        ]
    },
    {
        id: 9,
        category: "Biodiversity",
        title: "What is biodiversity?",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85",
        description: "Understand biodiversity at genetic, species and ecosystem levels and why it matters.",
        facts: [
            "Biodiversity includes variation within species.",
            "It includes diversity among species.",
            "It also includes ecosystem diversity."
        ]
    },
    {
        id: 10,
        category: "Biodiversity",
        title: "Food chains and food webs",
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=85",
        description: "Learn how energy flows through ecosystems and how organisms are connected through feeding relationships.",
        facts: [
            "Producers capture energy, commonly from sunlight.",
            "Consumers obtain energy by eating other organisms.",
            "Food webs show interconnected feeding relationships."
        ]
    },
    {
        id: 11,
        category: "Conservation",
        title: "Why species become endangered",
        image: "https://images.unsplash.com/photo-1557050543-4d5f8a6a6f0d?auto=format&fit=crop&w=1000&q=85",
        description: "Learn about the major pressures that cause wildlife populations to decline.",
        facts: [
            "Habitat destruction is a major threat to biodiversity.",
            "Illegal wildlife trade affects many species.",
            "Species may face several threats simultaneously."
        ]
    },
    {
        id: 12,
        category: "Conservation",
        title: "How wildlife conservation works",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85",
        description: "Discover how protected areas, habitat restoration, research and community participation contribute to conservation.",
        facts: [
            "Protected areas help conserve habitats.",
            "Monitoring supports evidence-based decisions.",
            "Community participation can improve conservation outcomes."
        ]
    }
];

// -----------------------------------------
// EDUCATIONAL VIDEO RESOURCES
// -----------------------------------------

// These are links to searches for educational videos.
// We use search links rather than inventing video IDs.

const learningVideos = [
    {
        title: "Wildlife and animal adaptations",
        category: "Wildlife",
        description: "Explore how animals adapt to different environments and survival challenges.",
        image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=85",
        search: "animal adaptations educational documentary"
    },
    {
        title: "Rainforest ecosystems",
        category: "Habitats",
        description: "Discover rainforest biodiversity, forest layers and ecosystem relationships.",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85",
        search: "rainforest ecosystem educational documentary"
    },
    {
        title: "Marine wildlife",
        category: "Habitats",
        description: "Learn about marine animals and the environments that support ocean life.",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85",
        search: "marine wildlife ocean documentary educational"
    },
    {
        title: "Biodiversity explained",
        category: "Biodiversity",
        description: "Understand biodiversity, ecosystems and why variety of life matters.",
        image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85",
        search: "biodiversity explained educational video"
    },
    {
        title: "Wildlife conservation",
        category: "Conservation",
        description: "Discover conservation efforts and how wildlife populations are protected.",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85",
        search: "wildlife conservation educational documentary"
    },
    {
        title: "Food webs and ecosystems",
        category: "Biodiversity",
        description: "Explore relationships between producers, consumers and decomposers.",
        image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=85",
        search: "food webs ecosystems educational video"
    }
];

// -----------------------------------------
// QUIZ QUESTION BANK
// -----------------------------------------

const wildlifeQuizQuestions = [
    {
        category: "Wildlife",
        question: "What is the main purpose of camouflage?",
        options: [
            "To help an animal blend with its surroundings",
            "To make animals grow faster",
            "To increase body temperature",
            "To produce food"
        ],
        answer: "To help an animal blend with its surroundings",
        explanation: "Camouflage helps animals avoid detection or sometimes approach prey."
    },
    {
        category: "Wildlife",
        question: "Which animal is the largest living mammal?",
        options: [
            "African elephant",
            "Blue whale",
            "Giraffe",
            "Hippopotamus"
        ],
        answer: "Blue whale",
        explanation: "The blue whale is the largest animal known to have lived on Earth."
    },
    {
        category: "Wildlife",
        question: "What is a group of lions commonly called?",
        options: [
            "Pack",
            "Colony",
            "Pride",
            "Flock"
        ],
        answer: "Pride",
        explanation: "A group of lions is commonly called a pride."
    },
    {
        category: "Wildlife",
        question: "Which animal is known for echolocation?",
        options: [
            "Bat",
            "Panda",
            "Giraffe",
            "Kangaroo"
        ],
        answer: "Bat",
        explanation: "Many bats use echolocation by emitting sounds and detecting returning echoes."
    },
    {
        category: "Wildlife",
        question: "What do herbivores primarily eat?",
        options: [
            "Other animals",
            "Plants",
            "Only insects",
            "Minerals"
        ],
        answer: "Plants",
        explanation: "Herbivores primarily eat plant material."
    },
    {
        category: "Habitats",
        question: "Which habitat receives very little rainfall?",
        options: [
            "Rainforest",
            "Wetland",
            "Desert",
            "Temperate forest"
        ],
        answer: "Desert",
        explanation: "Deserts are defined by low precipitation, although they may have different temperatures."
    },
    {
        category: "Habitats",
        question: "Which ecosystem is characterized by trees that shed leaves seasonally?",
        options: [
            "Deciduous forest",
            "Coral reef",
            "Open ocean",
            "Desert"
        ],
        answer: "Deciduous forest",
        explanation: "Many deciduous trees shed their leaves during particular seasons."
    },
    {
        category: "Habitats",
        question: "Where do coral reefs generally develop?",
        options: [
            "Cold mountain peaks",
            "Warm, shallow marine waters",
            "Dry desert plains",
            "Freshwater lakes"
        ],
        answer: "Warm, shallow marine waters",
        explanation: "Most reef-building corals grow in warm, shallow, sunlit marine environments."
    },
    {
        category: "Habitats",
        question: "Which habitat is associated with permanently or seasonally waterlogged soils?",
        options: [
            "Wetland",
            "Desert",
            "Savanna",
            "Mountain summit"
        ],
        answer: "Wetland",
        explanation: "Wetlands are ecosystems where water influences soil and biological conditions."
    },
    {
        category: "Habitats",
        question: "Which biome is commonly associated with grasses and scattered trees?",
        options: [
            "Savanna",
            "Deep ocean",
            "Polar ice",
            "Coral reef"
        ],
        answer: "Savanna",
        explanation: "Savannas are grass-dominated ecosystems that may contain scattered trees and shrubs."
    },
    {
        category: "Biodiversity",
        question: "What does biodiversity refer to?",
        options: [
            "Only the number of mammals",
            "The variety of life at different levels",
            "Only the size of forests",
            "The number of mountains"
        ],
        answer: "The variety of life at different levels",
        explanation: "Biodiversity includes genetic, species and ecosystem diversity."
    },
    {
        category: "Biodiversity",
        question: "What is a producer in a typical ecosystem?",
        options: [
            "An organism that obtains energy by eating animals",
            "An organism that makes organic matter, often using sunlight",
            "A predator",
            "A decomposer only"
        ],
        answer: "An organism that makes organic matter, often using sunlight",
        explanation: "Plants and many other organisms are producers because they create organic matter, commonly through photosynthesis."
    },
    {
        category: "Biodiversity",
        question: "What role do decomposers play?",
        options: [
            "They recycle nutrients from dead material",
            "They stop photosynthesis",
            "They only hunt large animals",
            "They create rainfall"
        ],
        answer: "They recycle nutrients from dead material",
        explanation: "Decomposers break down organic material and help return nutrients to ecosystems."
    },
    {
        category: "Biodiversity",
        question: "What is a food web?",
        options: [
            "A single animal's nest",
            "A network of feeding relationships",
            "A type of habitat",
            "A migration route"
        ],
        answer: "A network of feeding relationships",
        explanation: "Food webs show how multiple food chains connect within ecosystems."
    },
    {
        category: "Biodiversity",
        question: "Which is an example of a pollinator?",
        options: [
            "Honeybee",
            "Shark",
            "Tiger",
            "Crocodile"
        ],
        answer: "Honeybee",
        explanation: "Honeybees can transfer pollen between flowers while collecting nectar and pollen."
    },
    {
        category: "Conservation",
        question: "What is habitat fragmentation?",
        options: [
            "Combining habitats into one",
            "Breaking a habitat into smaller, separated areas",
            "Increasing rainfall",
            "Animal migration"
        ],
        answer: "Breaking a habitat into smaller, separated areas",
        explanation: "Fragmentation divides habitat into smaller patches and can restrict wildlife movement."
    },
    {
        category: "Conservation",
        question: "Which is a major cause of biodiversity decline?",
        options: [
            "Habitat destruction",
            "Responsible wildlife observation",
            "Environmental education",
            "Habitat restoration"
        ],
        answer: "Habitat destruction",
        explanation: "Habitat loss and degradation are major pressures on many species."
    },
    {
        category: "Conservation",
        question: "What does an endangered species classification indicate?",
        options: [
            "The species is common everywhere",
            "The species faces a very high risk of extinction in the wild",
            "The species is already extinct",
            "The species cannot reproduce"
        ],
        answer: "The species faces a very high risk of extinction in the wild",
        explanation: "Endangered is an IUCN threatened category indicating a very high extinction risk."
    },
    {
        category: "Conservation",
        question: "Which action helps protect wildlife?",
        options: [
            "Buying products made from illegally traded wildlife",
            "Disturbing nesting animals",
            "Protecting natural habitats",
            "Feeding wild animals in every situation"
        ],
        answer: "Protecting natural habitats",
        explanation: "Habitat protection is an important part of conserving species and ecological processes."
    },
    {
        category: "Conservation",
        question: "Why are wildlife corridors useful?",
        options: [
            "They prevent all animal movement",
            "They can connect separated habitat areas",
            "They remove all predators",
            "They replace natural habitats"
        ],
        answer: "They can connect separated habitat areas",
        explanation: "Wildlife corridors can help animals move between habitat patches, supporting connectivity."
    }
];

// -----------------------------------------
// LEARNING STATE
// -----------------------------------------

const learningState = {
    search: "",
    category: "All"
};

// -----------------------------------------
// DOM ELEMENTS
// -----------------------------------------

const learningSearch = document.getElementById("learningSearch");
const learningCategory = document.getElementById("learningCategory");
const learningCategoryButtons = document.getElementById("learningCategoryButtons");
const learningGrid = document.getElementById("learningGrid");
const learningResultCount = document.getElementById("learningResultCount");
const learningEmpty = document.getElementById("learningEmpty");
const learningVideosContainer = document.getElementById("learningVideos");

// -----------------------------------------
// CATEGORY BUTTONS
// -----------------------------------------

const learningCategories = [
    "All",
    "Wildlife",
    "Habitats",
    "Biodiversity",
    "Conservation"
];

function renderLearningCategoryButtons() {
    learningCategoryButtons.innerHTML = learningCategories.map(category => `
        <button
            class="learning-category-button ${learningState.category === category ? "active" : ""}"
            data-category="${category}"
        >
            ${category}
        </button>
    `).join("");

    learningCategoryButtons.querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {
            learningState.category = button.dataset.category;
            learningCategory.value = learningState.category;

            renderLearningCategoryButtons();
            renderLearningContent();
        });
    });
}

// -----------------------------------------
// FILTER LEARNING CONTENT
// -----------------------------------------

function getFilteredLearningContent() {
    return learningContent.filter(item => {
        const search = learningState.search.toLowerCase();

        const searchableText = [
            item.title,
            item.category,
            item.description,
            ...item.facts
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search);

        const matchesCategory =
            learningState.category === "All" ||
            item.category === learningState.category;

        return matchesSearch && matchesCategory;
    });
}

// -----------------------------------------
// LEARNING CARD
// -----------------------------------------

function renderLearningCard(item) {
    return `
        <article class="learning-card">

            <div class="learning-card-image-wrap">
                <img
                    class="learning-card-image"
                    src="${item.image}"
                    alt="${item.title}"
                    loading="lazy"
                >
            </div>

            <div class="learning-card-content">

                <span class="learning-category-tag">
                    ${item.category}
                </span>

                <h3 class="text-2xl serif mb-3">
                    ${item.title}
                </h3>

                <p class="text-sm text-gray-400 leading-7 mb-5">
                    ${item.description}
                </p>

                <div class="learning-facts">
                    <h4 class="text-sm font-semibold text-[#b7d3a5] mb-3">
                        Key facts
                    </h4>

                    <ul class="text-sm text-gray-400 leading-7 list-disc pl-5">
                        ${item.facts.map(fact => `<li>${fact}</li>`).join("")}
                    </ul>
                </div>

            </div>

        </article>
    `;
}

// -----------------------------------------
// RENDER LEARNING LIBRARY
// -----------------------------------------

function renderLearningContent() {
    const filtered = getFilteredLearningContent();

    learningGrid.innerHTML = filtered.map(renderLearningCard).join("");

    learningResultCount.textContent =
        `Showing ${filtered.length} of ${learningContent.length} learning topics`;

    learningEmpty.classList.toggle("hidden", filtered.length > 0);
    learningGrid.classList.toggle("hidden", filtered.length === 0);
}

// -----------------------------------------
// RENDER VIDEO RESOURCES
// -----------------------------------------

function renderLearningVideos() {
    learningVideosContainer.innerHTML = learningVideos.map(video => {
        const url = "https://www.youtube.com/results?search_query=" +
            encodeURIComponent(video.search);

        return `
            <article class="learning-video-card">

                <img
                    class="learning-video-image"
                    src="${video.image}"
                    alt="${video.title}"
                    loading="lazy"
                >

                <div class="learning-video-content">

                    <span class="learning-category-tag">
                        ${video.category}
                    </span>

                    <h3 class="text-xl serif mb-3">
                        ${video.title}
                    </h3>

                    <p class="text-sm text-gray-400 leading-7">
                        ${video.description}
                    </p>

                    <a
                        href="${url}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="learning-video-link"
                    >
                        Find educational videos ↗
                    </a>

                </div>

            </article>
        `;
    }).join("");
}

// -----------------------------------------
// SEARCH INPUT
// -----------------------------------------

learningSearch.addEventListener("input", () => {
    learningState.search = learningSearch.value;
    renderLearningContent();
});

// -----------------------------------------
// CATEGORY DROPDOWN
// -----------------------------------------

learningCategory.addEventListener("change", () => {
    learningState.category = learningCategory.value;

    renderLearningCategoryButtons();
    renderLearningContent();
});

// -----------------------------------------
// RESET LEARNING FILTERS
// -----------------------------------------

function resetLearningFilters() {
    learningState.search = "";
    learningState.category = "All";

    learningSearch.value = "";
    learningCategory.value = "All";

    renderLearningCategoryButtons();
    renderLearningContent();
}

document.getElementById("learningReset")
    .addEventListener("click", resetLearningFilters);

document.getElementById("learningEmptyReset")
    .addEventListener("click", resetLearningFilters);

// =========================================
// QUIZ SYSTEM
// =========================================

// Quiz state
// =========================================
// QUIZ SYSTEM - API INTEGRATED
// =========================================

const quizState = {
    questions: [],
    currentIndex: 0,
    score: 0,
    correct: 0,
    incorrect: 0,
    answered: false,
    selectedAnswer: null,
    category: "General",
    attemptId: null
};

const quizStart = document.getElementById("quizStart");
const quizGame = document.getElementById("quizGame");
const quizResults = document.getElementById("quizResults");

const quizProgressText = document.getElementById("quizProgressText");
const quizScoreText = document.getElementById("quizScoreText");
const quizProgressBar = document.getElementById("quizProgressBar");
const quizCategory = document.getElementById("quizCategory");
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizNext = document.getElementById("quizNext");

function shuffleArray(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

// -----------------------------------------
// START QUIZ FROM DATABASE
// -----------------------------------------

async function startQuiz() {
    quizStart.classList.add("hidden");
    quizResults.classList.add("hidden");
    quizGame.classList.remove("hidden");

    quizQuestion.textContent = "Loading quiz questions...";
    quizOptions.innerHTML = "";
    quizFeedback.classList.add("hidden");

    try {
        if (!API.token()) throw new Error("Log in to start a tracked quiz and earn XP.");
        const result = await API.request("/api/learning/attempts", { method: "POST", body: JSON.stringify({ category: "Wildlife", count: 20 }) });
        quizState.attemptId = result.attemptId;

        if (!result.data || result.data.length === 0) {
            throw new Error("No quiz questions are currently available.");
        }

        quizState.questions = result.data.map(question => {
            const options = question.options.map((option, index) => ({
                text: option,
                originalIndex: index
            }));

            return {
                id: question.id,
                category: question.category,
                question: question.question,
                options: shuffleArray(options),
                relatedAnimal: question.relatedAnimal
            };
        });

        quizState.currentIndex = 0;
        quizState.score = 0;
        quizState.correct = 0;
        quizState.incorrect = 0;
        quizState.answered = false;
        quizState.selectedAnswer = null;

        renderQuizQuestion();

    } catch (error) {
        quizGame.classList.add("hidden");
        quizStart.classList.remove("hidden");

        alert("Could not load quiz: " + error.message);
    }
}

// -----------------------------------------
// RENDER QUESTION
// -----------------------------------------

function renderQuizQuestion() {
    const question = quizState.questions[quizState.currentIndex];

    const total = quizState.questions.length;
    const current = quizState.currentIndex + 1;
    const progress = (current / total) * 100;

    quizState.answered = false;
    quizState.selectedAnswer = null;

    quizProgressText.textContent = `Question ${current} of ${total}`;
    quizScoreText.textContent = `Score: ${quizState.score}`;
    quizProgressBar.style.width = `${progress}%`;

    quizCategory.textContent = question.category;
    quizQuestion.textContent = question.question;

    quizFeedback.className = "hidden mt-6 rounded-2xl p-5";
    quizFeedback.innerHTML = "";

    quizNext.classList.add("hidden");

    quizOptions.innerHTML = question.options.map((option, index) => `
        <button class="quiz-option" data-option-index="${index}">
            <span class="quiz-option-letter">
                ${String.fromCharCode(65 + index)}
            </span>
            <span>${option.text}</span>
        </button>
    `).join("");

    quizOptions.querySelectorAll(".quiz-option").forEach(button => {
        button.addEventListener("click", () => {
            const selectedOption = question.options[
                Number(button.dataset.optionIndex)
            ];

            selectQuizAnswer(selectedOption);
        });
    });
}

// -----------------------------------------
// CHECK ANSWER USING BACKEND
// -----------------------------------------

async function selectQuizAnswer(selectedOption) {
    if (quizState.answered) return;

    quizState.answered = true;
    quizState.selectedAnswer = selectedOption;

    const question = quizState.questions[quizState.currentIndex];

    quizOptions.querySelectorAll(".quiz-option").forEach(button => {
        button.disabled = true;
    });

    quizFeedback.classList.remove("hidden");
    quizFeedback.innerHTML = `
        <p class="text-gray-300">Checking answer...</p>
    `;

    try {
        const result = await API.request("/api/learning/attempts/" + quizState.attemptId + "/answer", {
            method: "POST",
            body: JSON.stringify({ questionId: question.id, selectedAnswerIndex: selectedOption.originalIndex })
        });

        const isCorrect = result.correct;

        if (isCorrect) {
            quizState.score++;
            quizState.correct++;
        } else {
            quizState.incorrect++;
        }

        quizScoreText.textContent = `Score: ${quizState.score}`;

        quizOptions.querySelectorAll(".quiz-option").forEach(button => {
            const option = question.options[
                Number(button.dataset.optionIndex)
            ];

            if (option.originalIndex === result.correctAnswerIndex) {
                button.classList.add("correct");
            }

            if (
                option.originalIndex === selectedOption.originalIndex &&
                !isCorrect
            ) {
                button.classList.add("incorrect");
            }
        });

        quizFeedback.className = "mt-6 rounded-2xl p-5";

        if (isCorrect) {
            quizFeedback.classList.add("quiz-feedback-correct");

            quizFeedback.innerHTML = `
                <p class="font-semibold text-green-300 mb-2">
                    Correct answer!
                </p>
                <p class="text-sm text-gray-300 leading-7">
                    ${result.explanation || ""}
                </p>
            `;
        } else {
            quizFeedback.classList.add("quiz-feedback-incorrect");

            const correctOption = question.options.find(
                option => option.originalIndex === result.correctAnswerIndex
            );

            quizFeedback.innerHTML = `
                <p class="font-semibold text-red-300 mb-2">
                    Not quite!
                </p>
                <p class="text-sm text-gray-300 mb-2">
                    Correct answer:
                    <strong>${correctOption?.text || ""}</strong>
                </p>
                <p class="text-sm text-gray-300 leading-7">
                    ${result.explanation || ""}
                </p>
            `;
        }

        quizNext.classList.remove("hidden");

        quizNext.textContent =
            quizState.currentIndex === quizState.questions.length - 1
                ? "View results →"
                : "Next question →";

    } catch (error) {
        quizState.answered = false;

        quizFeedback.className = "mt-6 rounded-2xl p-5";
        quizFeedback.innerHTML = `
            <p class="text-red-300">
                Could not check your answer. Please try again.
            </p>
        `;

        quizOptions.querySelectorAll(".quiz-option").forEach(button => {
            button.disabled = false;
        });

        console.error(error);
    }
}

// -----------------------------------------
// NEXT QUESTION
// -----------------------------------------

function nextQuizQuestion() {
    if (!quizState.answered) return;

    if (quizState.currentIndex < quizState.questions.length - 1) {
        quizState.currentIndex++;
        renderQuizQuestion();
    } else {
        showQuizResults();
    }
}

// -----------------------------------------
// SAVE RESULT TO MONGODB
// -----------------------------------------

async function saveQuizResult() {
    if (!API.token() || !quizState.attemptId) return null;
    try {
        return await API.request("/api/learning/attempts/" + quizState.attemptId + "/complete", { method: "POST", body: JSON.stringify({}) });
    } catch (error) {
        console.error("Quiz result could not be finalized:", error);
        return null;
    }
}

// -----------------------------------------
// DISPLAY RESULTS
// -----------------------------------------

async function showQuizResults() {
    const total = quizState.questions.length;
    const percentage = Math.round((quizState.score / total) * 100);

    quizGame.classList.add("hidden");
    quizResults.classList.remove("hidden");

    document.getElementById("quizFinalScore").textContent =
        `${quizState.score}/${total}`;

    document.getElementById("quizPercentage").textContent =
        `${percentage}%`;

    let title;
    let message;
    let icon;

    if (percentage >= 90) {
        title = "Wildlife expert!";
        message = "Outstanding! You have an excellent understanding of wildlife, ecosystems and conservation.";
        icon = "🏆";
    } else if (percentage >= 70) {
        title = "Excellent work!";
        message = "Great knowledge! You understand many important concepts about the natural world.";
        icon = "🌟";
    } else if (percentage >= 50) {
        title = "Good effort!";
        message = "You have a solid foundation. Explore the Learning Center to strengthen your knowledge.";
        icon = "🌿";
    } else {
        title = "Keep exploring!";
        message = "Every expert starts by learning. Explore the knowledge library and try the challenge again.";
        icon = "📚";
    }

    document.getElementById("quizResultTitle").textContent = title;
    document.getElementById("quizResultMessage").textContent = message;
    document.getElementById("quizResultIcon").textContent = icon;

    document.getElementById("quizResultStats").innerHTML = `
        <div class="quiz-result-stat">
            <span class="quiz-result-stat-value">${quizState.correct}</span>
            <span class="quiz-result-stat-label">Correct answers</span>
        </div>

        <div class="quiz-result-stat">
            <span class="quiz-result-stat-value">${quizState.incorrect}</span>
            <span class="quiz-result-stat-label">Incorrect answers</span>
        </div>

        <div class="quiz-result-stat">
            <span class="quiz-result-stat-value">${total}</span>
            <span class="quiz-result-stat-label">Total questions</span>
        </div>
    `;

    const completion = await saveQuizResult();
    const saveMessage = document.getElementById("quizSaveMessage");
    if (saveMessage) {
        saveMessage.textContent = completion
            ? "Saved securely · +" + completion.xpAwarded + " XP · Level " + completion.progress.level + " · " + completion.progress.currentStreak + "-day streak"
            : "Your quiz result could not be finalized. Please check your connection and try again.";
    }
    if (completion && saveMessage) {
        const reward = document.createElement("p");
        reward.className = "text-sm text-[#b7d3a5] mt-3";
        reward.textContent = "Total XP: " + completion.progress.totalXp + " · Achievements: " + completion.progress.achievements.length;
        saveMessage.after(reward);
    }
}

// -----------------------------------------
// RESTART QUIZ
// -----------------------------------------

function restartQuiz() {
    quizResults.classList.add("hidden");
    quizGame.classList.add("hidden");
    quizStart.classList.remove("hidden");

    quizProgressBar.style.width = "0%";
}

// -----------------------------------------
// EVENT LISTENERS
// -----------------------------------------

document.getElementById("startQuiz")
    .addEventListener("click", startQuiz);

quizNext.addEventListener("click", nextQuizQuestion);

document.getElementById("restartQuiz")
    .addEventListener("click", restartQuiz);

// -----------------------------------------
function escapeLeaderboardText(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[character]));
}

// -----------------------------------------
// DAILY WILDLIFE CHALLENGE
// -----------------------------------------
let dailyChallengeQuestionId = null;
async function loadDailyChallenge() {
    const status = document.getElementById("dailyChallengeStatus");
    const questionNode = document.getElementById("dailyChallengeQuestion");
    const optionsNode = document.getElementById("dailyChallengeOptions");
    const feedback = document.getElementById("dailyChallengeFeedback");
    if (!status || !questionNode || !optionsNode || !feedback) return;
    try {
        const response = await API.request("/api/learning/daily-challenge");
        const challenge = response.challenge;
        if (!challenge || !challenge.question) { status.textContent = 'No challenge available'; questionNode.textContent = 'A new challenge will be available soon.'; return; }
        dailyChallengeQuestionId = challenge.id;
        questionNode.textContent = challenge.question.question;
        optionsNode.innerHTML = challenge.question.options.map((option, index) => `<button type="button" data-daily-index="${index}" class="quiz-option text-left">${String.fromCharCode(65 + index)}. ${escapeLeaderboardText(option)}</button>`).join('');
        if (response.completed) {
            status.textContent = 'Completed today';
            feedback.textContent = response.result?.isCorrect ? `You answered correctly and earned ${response.result.xpAwarded} XP.` : `Challenge completed. You earned ${response.result?.xpAwarded || 5} XP.`;
            optionsNode.querySelectorAll('button').forEach(button => { button.disabled = true; });
            return;
        }
        status.textContent = 'Today\u0027s challenge · ' + challenge.rewardXp + ' XP reward';
        feedback.textContent = 'Choose one answer. Your daily reward can only be claimed once.';
        optionsNode.querySelectorAll('button').forEach(button => button.addEventListener('click', () => submitDailyChallenge(Number(button.dataset.dailyIndex))));
    } catch (error) {
        status.textContent = 'Challenge could not load';
        questionNode.textContent = 'The daily wildlife challenge is temporarily unavailable.';
        optionsNode.innerHTML = '<button id="retryDailyChallenge" type="button" class="btn-outline sm:col-span-2">Retry loading challenge</button>';
        feedback.textContent = error.message || 'Check your connection and sign-in, then try again.';
        document.getElementById("retryDailyChallenge")?.addEventListener("click", () => {
            status.textContent = 'Loading today\u0027s challenge...';
            questionNode.textContent = 'Loading challenge question...';
            optionsNode.innerHTML = '';
            feedback.textContent = '';
            loadDailyChallenge();
        });
        console.error("Daily wildlife challenge failed to load:", error);
    }
}

async function submitDailyChallenge(selectedAnswerIndex) {
    const optionsNode = document.getElementById("dailyChallengeOptions");
    const feedback = document.getElementById("dailyChallengeFeedback");
    const status = document.getElementById("dailyChallengeStatus");
    if (!dailyChallengeQuestionId || !optionsNode || !feedback) return;
    optionsNode.querySelectorAll('button').forEach(button => { button.disabled = true; });
    try {
        const result = await API.request("/api/learning/daily-challenge/complete", { method: "POST", body: JSON.stringify({ questionId: dailyChallengeQuestionId, selectedAnswerIndex }) });
        feedback.textContent = (result.correct ? 'Correct answer. ' : 'Not quite. ') + (result.explanation || '') + ` You earned ${result.xpAwarded} XP.`;
        status.textContent = 'Completed for today';
        loadLearningLeaderboard();
        loadLearningProgress();
    } catch (error) {
        feedback.textContent = error.message || 'Your answer could not be submitted. Reload the challenge and try again.';
        optionsNode.querySelectorAll('button').forEach(button => { button.disabled = false; });
    }
}

const learningAchievementCatalog = {
    "first-quiz": ["First Steps", "Completed your first wildlife quiz."],
    "quiz-explorer": ["Quiz Explorer", "Completed five wildlife quizzes."],
    "dedicated-naturalist": ["Dedicated Naturalist", "Completed ten wildlife quizzes."],
    "perfect-score": ["Perfect Score", "Answered every question correctly in a quiz."],
    "three-day-streak": ["Three-Day Streak", "Recorded learning activity on three consecutive UTC days."],
    "week-of-wildlife": ["Week of Wildlife", "Recorded learning activity on seven consecutive UTC days."],
    "daily-challenger": ["Daily Challenger", "Completed your first daily wildlife challenge."],
    "week-of-challenges": ["Challenge Regular", "Completed seven daily wildlife challenges."]
};

async function loadLearningProgress() {
    const status = document.getElementById("learningProgressStatus");
    const stats = document.getElementById("learningProgressStats");
    const achievementsNode = document.getElementById("learningAchievements");
    if (!status || !stats || !achievementsNode) return;
    try {
        const response = await API.request("/api/learning/progress");
        const progress = response.data || {};
        const totalXp = Math.max(0, Number(progress.totalXp) || 0);
        const level = Math.max(1, Number(progress.level) || Math.floor(totalXp / 100) + 1);
        const currentXp = totalXp % 100;
        const completedChallenges = Math.max(0, Number(progress.dailyChallengesCompleted) || 0);
        const achievements = Array.isArray(progress.achievements) ? progress.achievements : [];
        const cards = [
            ["Total XP", totalXp.toLocaleString(), "Earned from verified learning activities"],
            ["Current level", level.toString(), "One level for each 100 XP"],
            ["Learning streak", (Number(progress.currentStreak) || 0) + " days", "Consecutive UTC days with learning activity"],
            ["Quizzes completed", (Number(progress.quizzesCompleted) || 0).toLocaleString(), "Completed full quiz attempts"],
            ["Daily challenges", completedChallenges.toLocaleString(), "Daily challenge rewards claimed"],
            ["Perfect quizzes", (Number(progress.perfectQuizzes) || 0).toLocaleString(), "Quiz attempts with every answer correct"],
            ["Longest streak", (Number(progress.longestStreak) || 0) + " days", "Your personal best learning streak"],
            ["Badges earned", achievements.length.toLocaleString(), "Achievements unlocked"]
        ];
        stats.innerHTML = cards.map(([label, value, note]) =>
            '<article class="rounded-2xl border border-white/10 bg-white/[0.035] p-4">' +
            '<p class="text-xs text-gray-400">' + label + '</p>' +
            '<p class="text-2xl serif text-[#b7d3a5] mt-2">' + escapeLeaderboardText(value) + '</p>' +
            '<p class="text-xs text-gray-500 mt-2 leading-5">' + note + '</p></article>'
        ).join("");
        const levelLabel = document.getElementById("learningLevelProgressLabel");
        const levelBar = document.getElementById("learningLevelProgressBar");
        if (levelLabel) levelLabel.textContent = currentXp + " / 100 XP";
        if (levelBar) levelBar.style.width = currentXp + "%";
        const count = document.getElementById("learningAchievementCount");
        if (count) count.textContent = achievements.length + " earned";
        const allKeys = Object.keys(learningAchievementCatalog);
        achievementsNode.innerHTML = allKeys.map(key => {
            const item = learningAchievementCatalog[key];
            const earned = achievements.includes(key);
            return '<article class="rounded-2xl border ' + (earned ? 'border-[#b7d3a5]/35 bg-[#b7d3a5]/[0.07]' : 'border-white/10 bg-white/[0.02]') + ' p-4">' +
                '<div class="flex items-center justify-between gap-2"><h4 class="font-semibold text-sm">' + item[0] + '</h4>' +
                '<span class="text-[10px] uppercase tracking-wider ' + (earned ? 'text-[#b7d3a5]' : 'text-gray-500') + '">' + (earned ? 'Unlocked' : 'Locked') + '</span></div>' +
                '<p class="text-xs text-gray-400 leading-5 mt-2">' + item[1] + '</p></article>';
        }).join("");
        status.textContent = "Progress synced from your account.";
    } catch (error) {
        status.textContent = error.status === 401
            ? "Sign in to view your personal learning progress."
            : "Your progress could not be loaded. Refresh the page to retry.";
        stats.innerHTML = '<p class="text-sm text-gray-400 col-span-full">Your learning statistics are temporarily unavailable.</p>';
        achievementsNode.innerHTML = '<p class="text-sm text-gray-400 col-span-full">Achievement data will appear when your account progress loads.</p>';
        console.error("Learning progress failed to load:", error);
    }
}

// VERIFIED XP LEADERBOARD
// -----------------------------------------
async function loadLearningLeaderboard() {
    const container = document.getElementById("learningLeaderboard");
    const status = document.getElementById("leaderboardStatus");
    if (!container || !status) return;
    try {
        const response = await API.request("/api/learning/leaderboard?limit=10");
        const rows = response.data || [];
        if (!rows.length) { container.innerHTML = '<p class="text-sm text-gray-400">No learners have earned XP yet. Complete a quiz to appear here.</p>'; status.textContent = "No rankings yet"; return; }
        container.innerHTML = rows.map(row => `<article class="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"><div class="flex items-center gap-4 min-w-0"><span class="text-sm text-[#b7d3a5] w-8">#${row.rank}</span><div class="min-w-0"><p class="font-medium truncate">${escapeLeaderboardText(row.displayName)}</p><p class="text-xs text-gray-400">Level ${row.level} · ${row.quizzesCompleted} quizzes · ${row.currentStreak}-day streak</p></div></div><strong class="text-[#b7d3a5] whitespace-nowrap">${row.totalXp} XP</strong></article>`).join("");
        status.textContent = "Top " + rows.length + " learners";
    } catch (error) {
        container.innerHTML = '<p class="text-sm text-gray-400">Leaderboard is temporarily unavailable.</p>';
        status.textContent = "Unable to load rankings";
        console.error(error);
    }
}
// -----------------------------------------
// INITIALIZATION
// -----------------------------------------

renderLearningCategoryButtons();
renderLearningContent();
renderLearningVideos();
loadLearningLeaderboard();
loadDailyChallenge();
loadLearningProgress();

console.log("WildSphere Learning Center initialized with API.");