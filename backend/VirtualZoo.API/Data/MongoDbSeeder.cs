using MongoDB.Driver;
using VirtualZoo.API.Models.Animals;
using VirtualZoo.API.Models.Habitats;
using VirtualZoo.API.Models.Quizzes;
using VirtualZoo.API.Models.Learning;

namespace VirtualZoo.API.Data
{
    public class MongoDbSeeder
    {
        private readonly MongoDbContext _context;

        public MongoDbSeeder(MongoDbContext context)
        {
            _context = context;
        }

        public async Task SeedAsync()
        {
            await SeedAnimalsAsync();
            await SeedHabitatsAsync();
            await SeedQuizQuestionsAsync();
            await SeedVideosAsync();

            Console.WriteLine("WildSphere database seeding completed.");
        }

        private async Task SeedAnimalsAsync()
        {
            List<Animal> animals = new()
            {
                new Animal
                {
                    Name = "Bengal Tiger",
                    ImageUrl = "./assets/animals/bengal-tiger.jpg",
                    ScientificName = "Panthera tigris tigris",
                    Category = "Mammal",
                    Habitat = "Tropical Forest",
                    Region = "India",
                    Diet = "Carnivore",
                    ConservationStatus = "Endangered",
                    Description = "The Bengal tiger (Panthera tigris tigris) is a large solitary predator native to the Indian subcontinent. Its orange coat, dark vertical stripes and powerful body provide camouflage in forests and grasslands. It plays an important ecological role by regulating populations of large herbivores and maintaining healthy ecosystems.",
                    Lifespan = "Approximately 10–15 years in the wild; some individuals live longer in managed care.",
                    Size = "Head and body approximately 2.7–3.1 m in large males including measurements commonly reported with the tail; females are smaller. Tail is around 0.9–1.1 m.",
                    Weight = "Adult males commonly around 180–260 kg; females often around 100–160 kg. Values vary by region and individual.",
                    GeographicRange = "India, with smaller populations or populations in neighbouring parts of Bangladesh, Nepal and Bhutan. Historically its range was wider across the Indian subcontinent.",
                    Behavior = "Primarily solitary and territorial. Tigers use scent marks, scratches and vocalisations to communicate. They are generally most active during cooler hours and can swim well.",
                    Reproduction = "Gestation is approximately 3.5 months. Litters usually contain 2–4 cubs. Cubs remain dependent on their mother for roughly 18–24 months.",
                    Adaptations = "Stripe patterns camouflage individuals in vegetation; strong forelimbs and retractable claws help capture prey; keen hearing and night vision aid hunting; powerful swimming ability helps cross waterways.",

                    InterestingFacts = new[]
                    {
                        "Every tiger has a unique stripe pattern.",
                        "Tigers are excellent swimmers."
                    },
                    Threats = new[]
                    {
                        "Poaching",
                        "Habitat loss"
                    },
                    ConservationActions = new[]
                    {
                        "Protect tiger habitats",
                        "Stop wildlife trafficking"
                    },
                    IsExtinct = false,
                    IsFeatured = true
                },

                new Animal
                {
                    Name = "African Elephant",
                    ImageUrl = "./assets/animals/african-elephant.jpg",
                    ScientificName = "Loxodonta africana",
                    Category = "Mammal",
                    Habitat = "Savanna",
                    Region = "Africa",
                    Diet = "Herbivore",
                    ConservationStatus = "Endangered",
                    Description = "The African savanna elephant (Loxodonta africana) is the largest living land animal. Its trunk combines the nose and upper lip and is used for breathing, smelling, drinking, grasping food and communication. Elephants are intelligent, highly social mammals that shape landscapes by feeding, moving seeds and creating pathways and water access.",
                    Lifespan = "Often around 60–70 years in the wild, although lifespan varies with conditions.",
                    Size = "Shoulder height commonly about 2.5–4 m; adult males are generally larger than females.",
                    Weight = "Approximately 2,000–6,000 kg, depending on sex, age and population.",
                    GeographicRange = "Sub-Saharan Africa, including savannas, woodlands and some forest-edge environments. Populations are fragmented across many countries.",
                    Behavior = "Females and young live in family groups led by an experienced matriarch. Adult males often live alone or in bachelor groups. Elephants communicate through touch, visual signals, vocalisations and low-frequency sounds.",
                    Reproduction = "Gestation is about 22 months, one of the longest among mammals. Usually one calf is born and receives care from its mother and other females in the family group.",
                    Adaptations = "The trunk has many muscles and can perform delicate tasks; large ears help release heat; tusks assist in digging, lifting and defence; broad feet support heavy body weight.",

                    InterestingFacts = new[]
                    {
                        "Elephants communicate using low-frequency sounds.",
                        "They use their trunks for many different tasks."
                    },
                    Threats = new[]
                    {
                        "Poaching",
                        "Habitat fragmentation"
                    },
                    ConservationActions = new[]
                    {
                        "Anti-poaching protection",
                        "Protect migration corridors"
                    },
                    IsExtinct = false,
                    IsFeatured = true
                },

                new Animal
                {
                    Name = "Blue Whale",
                    ImageUrl = "./assets/animals/blue-whale.jpg",
                    ScientificName = "Balaenoptera musculus",
                    Category = "Mammal",
                    Habitat = "Ocean",
                    Region = "Worldwide Oceans",
                    Diet = "Krill",
                    ConservationStatus = "Endangered",
                    Description = "The blue whale (Balaenoptera musculus) is the largest animal known to have lived on Earth. This marine mammal is a baleen whale that feeds mainly on krill by taking in large volumes of water and filtering prey through baleen plates. Blue whales migrate between feeding and breeding areas, although migration patterns differ among populations.",
                    Lifespan = "Estimated at roughly 80–90 years or more; precise estimates vary among populations and individuals.",
                    Size = "Commonly around 24–30 m long; some individuals are longer. Females are generally larger than males.",
                    Weight = "Often approximately 100–150 tonnes; very large individuals may exceed this range.",
                    GeographicRange = "Found in oceans worldwide, with population-specific distribution and migration routes. They are absent from some regions and their seasonal movements vary.",
                    Behavior = "Usually observed alone or in small, loosely associated groups. They communicate with low-frequency calls that can travel long distances underwater and may migrate seasonally.",
                    Reproduction = "Gestation is approximately 10–12 months. Calves are born in warm or lower-latitude waters in many populations and nurse for several months.",
                    Adaptations = "Baleen plates filter krill; expandable throat grooves allow large volumes of water to be engulfed; streamlined bodies aid long-distance swimming; thick blubber stores energy and insulates.",

                    InterestingFacts = new[]
                    {
                        "Blue whales can reach enormous lengths.",
                        "Their diet mainly consists of tiny krill."
                    },
                    Threats = new[]
                    {
                        "Ship strikes",
                        "Ocean noise",
                        "Climate change"
                    },
                    ConservationActions = new[]
                    {
                        "Protect marine habitats",
                        "Reduce ship collision risks"
                    },
                    IsExtinct = false,
                    IsFeatured = true
                },

                new Animal
                {
                    Name = "Red Panda",
                    ImageUrl = "./assets/animals/red-panda.jpg",
                    ScientificName = "Ailurus fulgens",
                    Category = "Mammal",
                    Habitat = "Temperate Forest",
                    Region = "Himalayas",
                    Diet = "Omnivore",
                    ConservationStatus = "Endangered",
                    Description = "The red panda (Ailurus fulgens) is a small arboreal mammal native to the eastern Himalayas and nearby mountain forests. Despite its name, it is not closely related to the giant panda. It has reddish fur, a bushy ringed tail and a diet dominated by bamboo, supplemented by other plant material and occasional animal foods.",
                    Lifespan = "Approximately 8–10 years in the wild; longer lifespans are possible in managed care.",
                    Size = "Head and body approximately 50–65 cm; bushy tail approximately 30–50 cm.",
                    Weight = "Typically around 3–6 kg, with variation by sex, age and population.",
                    GeographicRange = "Temperate mountain forests of Nepal, India, Bhutan, Myanmar and China, within a fragmented range in the eastern Himalayas and adjoining regions.",
                    Behavior = "Usually solitary and largely arboreal. Red pandas rest in trees, are often more active during cooler periods and use scent marking to communicate and maintain territories.",
                    Reproduction = "Breeding usually occurs seasonally. Gestation is approximately 130 days, though delayed implantation can affect timing. A litter commonly contains 1–4 cubs, often born in a sheltered nest.",
                    Adaptations = "Dense fur insulates against cold; a bushy tail provides balance and can wrap around the body for warmth; curved claws help climb; a wrist bone acts like a thumb for gripping bamboo.",

                    InterestingFacts = new[]
                    {
                        "Red pandas spend much of their time in trees.",
                        "They have a special wrist bone that helps grip bamboo."
                    },
                    Threats = new[]
                    {
                        "Deforestation",
                        "Illegal wildlife trade"
                    },
                    ConservationActions = new[]
                    {
                        "Protect forest habitats",
                        "Prevent illegal wildlife trade"
                    },
                    IsExtinct = false,
                    IsFeatured = true
                },

                new Animal
                {
                    Name = "Dodo",
                    ImageUrl = "./assets/animals/dodo.jpg",
                    ScientificName = "Raphus cucullatus",
                    Category = "Bird",
                    Habitat = "Island Forest",
                    Region = "Mauritius",
                    Diet = "Omnivore",
                    ConservationStatus = "Extinct",
                    Description = "The dodo (Raphus cucullatus) was a large flightless bird endemic to Mauritius, an island in the Indian Ocean. It evolved in an ecosystem with few terrestrial predators and became extinct during the late seventeenth century after human arrival brought hunting, habitat change and introduced animals. Its biology is reconstructed from historical accounts, remains and modern research.",
                    Lifespan = "Unknown. Reliable measurements of lifespan in the wild are unavailable because the species is extinct.",
                    Size = "Estimated roughly 1 m tall, though reconstructions and estimates vary.",
                    Weight = "Historical and modern estimates vary widely; often estimated at approximately 10–20 kg, with uncertainty.",
                    GeographicRange = "Mauritius only. The dodo was endemic to this Indian Ocean island.",
                    Behavior = "A flightless terrestrial bird. Its precise diet, social behaviour and seasonal patterns are not fully known; evidence suggests it used forest and other island habitats.",
                    Reproduction = "Details are uncertain. Like other birds, it laid eggs, but dependable information on clutch size, nesting behaviour and breeding season is limited.",
                    Adaptations = "Flightlessness was possible in an island environment with limited terrestrial predators. Strong legs supported walking and foraging; its large bill and body form are known mainly from skeletal remains and historical descriptions.",

                    InterestingFacts = new[]
                    {
                        "The dodo lived only on Mauritius.",
                        "It could not fly."
                    },
                    Threats = new[]
                    {
                        "Human hunting",
                        "Introduced animals",
                        "Habitat destruction"
                    },
                    ConservationActions = new[]
                    {
                        "Protect endangered island species",
                        "Prevent invasive species introductions"
                    },
                    IsExtinct = true,
                    IsFeatured = false
                },

                new Animal
                {
                    Name = "Lion",
                    ImageUrl = "./assets/animals/lion.jpg",
                    ScientificName = "Panthera leo",
                    Category = "Mammal",
                    Habitat = "Savanna",
                    Region = "Sub-Saharan Africa",
                    Diet = "Carnivore",
                    ConservationStatus = "Vulnerable",
                    Description = "The lion is a large social cat that lives in groups called prides. It is an apex predator in many African ecosystems.",
                    Lifespan = "Approximately 10–15 years in the wild.",
                    Size = "Head and body approximately 1.4–2.5 m.",
                    Weight = "Approximately 120–250 kg, varying by sex and population.",
                    GeographicRange = "Mainly sub-Saharan Africa, with a small population in India's Gir landscape.",
                    Behavior = "Social cats living in prides. Females commonly cooperate in hunting and raising cubs.",
                    Reproduction = "Gestation around 110 days; litters commonly contain 1–4 cubs.",
                    Adaptations = "Powerful jaws, retractable claws, camouflage coloration, strong night vision and cooperative hunting.",
                    InterestingFacts = new[] { "Lions are the most social of the big cats.", "A lion's roar can be heard from several kilometres away." },
                    Threats = new[] { "Habitat loss", "Human-wildlife conflict", "Declining prey populations" },
                    ConservationActions = new[] { "Protect connected habitats", "Support community conservation", "Reduce human-lion conflict" },
                    IsExtinct = false,
                    IsFeatured = false
                },
                new Animal
                {
                    Name = "Giraffe",
                    ImageUrl = "./assets/animals/giraffe.jpg",
                    ScientificName = "Giraffa camelopardalis",
                    Category = "Mammal",
                    Habitat = "Savanna and Woodland",
                    Region = "Africa",
                    Diet = "Herbivore",
                    ConservationStatus = "Vulnerable",
                    Description = "Giraffes are the tallest living land animals. Their long necks and legs help them browse leaves high above the ground.",
                    Lifespan = "Approximately 20–25 years in the wild.",
                    Size = "Can reach approximately 5–6 m in height.",
                    Weight = "Adult males can weigh around 1,000–1,900 kg; females are generally lighter.",
                    GeographicRange = "Various regions of sub-Saharan Africa, with populations fragmented across their range.",
                    Behavior = "Generally live in loose social groups whose membership changes over time.",
                    Reproduction = "Gestation around 15 months; usually one calf is born.",
                    Adaptations = "Long neck and tongue for browsing, patterned coat for camouflage, and specialised cardiovascular adaptations to manage blood flow.",
                    InterestingFacts = new[] { "Giraffes have unique coat patterns.", "Their tongues can be around 45 cm long." },
                    Threats = new[] { "Habitat loss", "Illegal hunting", "Habitat fragmentation" },
                    ConservationActions = new[] { "Protect habitats and corridors", "Monitor wild populations", "Support community conservation" },
                    IsExtinct = false,
                    IsFeatured = false
                },
                new Animal
                {
                    Name = "Gorilla",
                    ImageUrl = "./assets/animals/gorilla.jpg",
                    ScientificName = "Gorilla beringei",
                    Category = "Mammal",
                    Habitat = "Tropical Forest",
                    Region = "Central and East Africa",
                    Diet = "Herbivore",
                    ConservationStatus = "Critically Endangered",
                    Description = "Gorillas are highly intelligent great apes that live in forest habitats. They have complex social relationships and are primarily plant-eating.",
                    Lifespan = "Around 35–40 years in the wild, with longer lifespans possible in managed care.",
                    Size = "Standing height approximately 1.2–1.8 m.",
                    Weight = "Adult males may weigh approximately 140–200 kg or more depending on subspecies.",
                    GeographicRange = "Central African forests; eastern gorillas occur in parts of the Democratic Republic of the Congo, Rwanda and Uganda.",
                    Behavior = "Live in family groups often led by a dominant silverback. Groups communicate through vocalisations, gestures and body language.",
                    Reproduction = "Gestation around 8.5 months; infants are dependent on their mothers for several years.",
                    Adaptations = "Strong arms, grasping hands, large body size and specialised digestive systems for plant foods.",
                    InterestingFacts = new[] { "Gorillas share much of their DNA with humans.", "They build nests to rest and sleep." },
                    Threats = new[] { "Habitat loss", "Disease", "Poaching", "Conflict and instability in some habitats" },
                    ConservationActions = new[] { "Protect forest habitat", "Anti-poaching efforts", "Wildlife health monitoring" },
                    IsExtinct = false,
                    IsFeatured = false
                },
                new Animal
                {
                    Name = "Polar Bear",
                    ImageUrl = "./assets/animals/polar-bear.jpg",
                    ScientificName = "Ursus maritimus",
                    Category = "Mammal",
                    Habitat = "Arctic Sea Ice",
                    Region = "Arctic",
                    Diet = "Carnivore",
                    ConservationStatus = "Vulnerable",
                    Description = "Polar bears are large Arctic predators strongly adapted to life on sea ice, where they hunt seals.",
                    Lifespan = "Approximately 20–25 years in the wild.",
                    Size = "Adult males can reach around 2.4–3 m in length.",
                    Weight = "Adult males commonly weigh around 350–700 kg; females are smaller.",
                    GeographicRange = "Arctic regions of Canada, Greenland, Norway, Russia and the United States (Alaska).",
                    Behavior = "Usually solitary. They spend much of their time travelling, hunting and resting on sea ice.",
                    Reproduction = "Mating occurs in spring; females give birth to usually 1–2 cubs in winter dens.",
                    Adaptations = "Thick insulating fur and blubber, large paws for swimming and walking on ice, and a strong sense of smell.",
                    InterestingFacts = new[] { "Polar bears are excellent swimmers.", "Their skin is black beneath their fur." },
                    Threats = new[] { "Climate change and sea-ice loss", "Pollution", "Human-bear conflict" },
                    ConservationActions = new[] { "Reduce greenhouse-gas emissions", "Protect denning areas", "Manage human-bear conflict" },
                    IsExtinct = false,
                    IsFeatured = false
                },
                new Animal
                {
                    Name = "Green Sea Turtle",
                    ImageUrl = "./assets/animals/green-sea-turtle.jpg",
                    ScientificName = "Chelonia mydas",
                    Category = "Reptile",
                    Habitat = "Tropical and Subtropical Oceans",
                    Region = "Worldwide Tropical Oceans",
                    Diet = "Herbivore",
                    ConservationStatus = "Endangered",
                    Description = "The green sea turtle is a marine turtle that migrates between feeding grounds and nesting beaches. Adults primarily eat seagrasses and algae.",
                    Lifespan = "Several decades; exact lifespan estimates are uncertain.",
                    Size = "Shell length commonly around 80–120 cm in adults.",
                    Weight = "Often around 100–200 kg in mature individuals.",
                    GeographicRange = "Tropical and subtropical oceans worldwide, nesting on suitable beaches.",
                    Behavior = "Migrates long distances between feeding and nesting areas. Females return to beaches to lay eggs.",
                    Reproduction = "Females lay clutches of eggs in sandy nests; incubation temperature influences hatchling sex.",
                    Adaptations = "Streamlined shell, powerful flippers for swimming, salt glands to excrete excess salt and navigation abilities during migration.",
                    InterestingFacts = new[] { "Green sea turtles migrate between feeding and nesting areas.", "Their name comes from the colour of their body fat, not their shell." },
                    Threats = new[] { "Bycatch", "Plastic pollution", "Coastal development", "Climate change" },
                    ConservationActions = new[] { "Protect nesting beaches", "Reduce fishing bycatch", "Reduce marine plastic pollution" },
                    IsExtinct = false,
                    IsFeatured = false
                }
            };

            foreach (Animal animal in animals)
            {
                var filter = Builders<Animal>.Filter.Eq(a => a.Name, animal.Name);

                var update = Builders<Animal>.Update
                    .SetOnInsert(a => a.ScientificName, animal.ScientificName)
                    .SetOnInsert(a => a.Category, animal.Category)
                    .SetOnInsert(a => a.Habitat, animal.Habitat)
                    .SetOnInsert(a => a.Region, animal.Region)
                    .SetOnInsert(a => a.Diet, animal.Diet)
                    .SetOnInsert(a => a.ConservationStatus, animal.ConservationStatus)
                    .SetOnInsert(a => a.ImageUrl, animal.ImageUrl)
                    .SetOnInsert(a => a.Description, animal.Description)
                    .SetOnInsert(a => a.Lifespan, animal.Lifespan)
                    .SetOnInsert(a => a.Size, animal.Size)
                    .SetOnInsert(a => a.Weight, animal.Weight)
                    .SetOnInsert(a => a.GeographicRange, animal.GeographicRange)
                    .SetOnInsert(a => a.Behavior, animal.Behavior)
                    .SetOnInsert(a => a.Reproduction, animal.Reproduction)
                    .SetOnInsert(a => a.Adaptations, animal.Adaptations)
                    .SetOnInsert(a => a.InterestingFacts, animal.InterestingFacts)
                    .SetOnInsert(a => a.Threats, animal.Threats)
                    .SetOnInsert(a => a.ConservationActions, animal.ConservationActions)
                    .SetOnInsert(a => a.IsExtinct, animal.IsExtinct)
                    .SetOnInsert(a => a.IsFeatured, animal.IsFeatured)
                    .SetOnInsert(a => a.UpdatedAt, DateTime.UtcNow)
                    .SetOnInsert(a => a.CreatedAt, animal.CreatedAt);

                await _context.Animals.UpdateOneAsync(
                    filter,
                    update,
                    new UpdateOptions { IsUpsert = true });
            }

            Console.WriteLine($"{animals.Count} animal profiles inserted/updated.");
        }

        private async Task SeedHabitatsAsync()
        {
            long count = await _context.Habitats.CountDocumentsAsync(
                FilterDefinition<Habitat>.Empty);

            if (count > 0)
            {
                Console.WriteLine("Habitats already exist. Skipping seed.");
                return;
            }

            List<Habitat> habitats = new()
            {
                new Habitat
                {
                    Name = "Tropical Rainforest",
                    Type = "Forest",
                    Location = "South America, Africa and Asia",
                    Climate = "Warm and humid with heavy rainfall",
                    Description = "Tropical rainforests contain incredible biodiversity and dense vegetation.",
                    Animals = new[]
                    {
                        "Jaguar",
                        "Red Panda",
                        "Tiger"
                    },
                    Threats = new[]
                    {
                        "Deforestation",
                        "Climate change"
                    },
                    ConservationActions = new[]
                    {
                        "Forest protection",
                        "Sustainable land management"
                    }
                },

                new Habitat
                {
                    Name = "African Savanna",
                    Type = "Grassland",
                    Location = "Africa",
                    Climate = "Warm with seasonal rainfall",
                    Description = "The African savanna is a grassland ecosystem with scattered trees and large wildlife.",
                    Animals = new[]
                    {
                        "African Elephant",
                        "Lion",
                        "Giraffe"
                    },
                    Threats = new[]
                    {
                        "Habitat fragmentation",
                        "Poaching"
                    },
                    ConservationActions = new[]
                    {
                        "Wildlife reserves",
                        "Habitat restoration"
                    }
                },

                new Habitat
                {
                    Name = "Marine Ocean",
                    Type = "Marine",
                    Location = "Worldwide",
                    Climate = "Varies by ocean region",
                    Description = "Marine ecosystems support a huge variety of life, from microscopic organisms to enormous whales.",
                    Animals = new[]
                    {
                        "Blue Whale",
                        "Sea Turtle",
                        "Dolphin"
                    },
                    Threats = new[]
                    {
                        "Plastic pollution",
                        "Overfishing"
                    },
                    ConservationActions = new[]
                    {
                        "Reduce marine pollution",
                        "Protect marine reserves"
                    }
                }
            };

            await _context.Habitats.InsertManyAsync(habitats);

            Console.WriteLine($"{habitats.Count} habitats inserted.");
        }

        private async Task SeedQuizQuestionsAsync()
        {
            // Upsert by question text so existing quiz history and question IDs remain valid.
            // All questions in this bank are available to the general Wildlife quiz.
            List<QuizQuestion> questions = new()
            {
                new QuizQuestion { Question = "Which is the largest living land animal?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Lion", "African Elephant", "Giraffe", "Rhino" }, CorrectAnswerIndex = 1, Explanation = "The African elephant is the largest living land animal.", RelatedAnimal = "African Elephant" },
                new QuizQuestion { Question = "What is the main diet of a blue whale?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Fish", "Seaweed", "Krill", "Squid" }, CorrectAnswerIndex = 2, Explanation = "Blue whales feed mainly on krill.", RelatedAnimal = "Blue Whale" },
                new QuizQuestion { Question = "Where did the dodo originally live?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "India", "Mauritius", "Australia", "Madagascar" }, CorrectAnswerIndex = 1, Explanation = "The dodo was endemic to Mauritius.", RelatedAnimal = "Dodo" },
                new QuizQuestion { Question = "What is the scientific name of the Bengal tiger?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Panthera leo", "Panthera tigris tigris", "Acinonyx jubatus", "Puma concolor" }, CorrectAnswerIndex = 1, Explanation = "The Bengal tiger is Panthera tigris tigris.", RelatedAnimal = "Bengal Tiger" },
                new QuizQuestion { Question = "Which animal is known for using echolocation to navigate?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Bat", "Giraffe", "Panda", "Ostrich" }, CorrectAnswerIndex = 0, Explanation = "Many bat species use echolocation to navigate and locate prey.", RelatedAnimal = "Bat" },
                new QuizQuestion { Question = "What is a group of lions commonly called?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Pack", "Pride", "Colony", "Herd" }, CorrectAnswerIndex = 1, Explanation = "A social group of lions is called a pride.", RelatedAnimal = "Lion" },
                new QuizQuestion { Question = "Which of these is a marsupial?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Koala", "Tiger", "Polar bear", "Dolphin" }, CorrectAnswerIndex = 0, Explanation = "Koalas are marsupials; females carry young in a pouch.", RelatedAnimal = "Koala" },
                new QuizQuestion { Question = "What helps a polar bear stay warm in Arctic conditions?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Thin skin", "Blubber and dense fur", "Large ears", "Scales" }, CorrectAnswerIndex = 1, Explanation = "A thick layer of blubber and dense insulating fur reduce heat loss.", RelatedAnimal = "Polar Bear" },
                new QuizQuestion { Question = "Which bird is famous for its ability to mimic many sounds?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Penguin", "Lyrebird", "Flamingo", "Albatross" }, CorrectAnswerIndex = 1, Explanation = "Lyrebirds are exceptional vocal mimics.", RelatedAnimal = "Lyrebird" },
                new QuizQuestion { Question = "What is the primary role of decomposers in an ecosystem?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Create sunlight", "Recycle nutrients", "Stop rainfall", "Produce oxygen only" }, CorrectAnswerIndex = 1, Explanation = "Decomposers break down organic matter and return nutrients to ecosystems.", RelatedAnimal = "Ecosystems" },
                new QuizQuestion { Question = "Which of these animals is a reptile?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Salamander", "Crocodile", "Frog", "Newt" }, CorrectAnswerIndex = 1, Explanation = "Crocodiles are reptiles; salamanders, frogs and newts are amphibians.", RelatedAnimal = "Crocodile" },
                new QuizQuestion { Question = "What is the main threat to sea turtles from discarded fishing gear?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Entanglement", "Overheating", "Lack of fresh water", "Excessive fur growth" }, CorrectAnswerIndex = 0, Explanation = "Discarded fishing gear can entangle sea turtles and cause injury or drowning.", RelatedAnimal = "Sea Turtle" },
                new QuizQuestion { Question = "Which mammal lays eggs?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Kangaroo", "Platypus", "Sloth", "Meerkat" }, CorrectAnswerIndex = 1, Explanation = "The platypus is an egg-laying mammal called a monotreme.", RelatedAnimal = "Platypus" },
                new QuizQuestion { Question = "What is the term for an animal that is active mainly at night?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Diurnal", "Nocturnal", "Aquatic", "Arboreal" }, CorrectAnswerIndex = 1, Explanation = "Nocturnal animals are primarily active at night.", RelatedAnimal = "Owl" },
                new QuizQuestion { Question = "Which ecosystem is characterised by permanently frozen subsoil?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Tundra", "Tropical rainforest", "Mangrove", "Savanna" }, CorrectAnswerIndex = 0, Explanation = "Permafrost is a defining feature of much of the Arctic tundra.", RelatedAnimal = "Arctic Fox" },
                new QuizQuestion { Question = "What is biodiversity?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Variety of life", "Only the number of predators", "A type of weather", "A single habitat" }, CorrectAnswerIndex = 0, Explanation = "Biodiversity describes the variety of life at genetic, species and ecosystem levels.", RelatedAnimal = "Biodiversity" },
                new QuizQuestion { Question = "Which animal is the fastest land animal over short distances?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Lion", "Cheetah", "Horse", "Grey wolf" }, CorrectAnswerIndex = 1, Explanation = "The cheetah is the fastest land animal over short bursts.", RelatedAnimal = "Cheetah" },
                new QuizQuestion { Question = "What is the primary function of a giraffe's long neck?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Digging", "Reaching leaves high in trees", "Swimming faster", "Storing water" }, CorrectAnswerIndex = 1, Explanation = "A long neck helps giraffes browse foliage high above the ground.", RelatedAnimal = "Giraffe" },
                new QuizQuestion { Question = "Which conservation status means a species faces an extremely high risk of extinction in the wild?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Least Concern", "Near Threatened", "Critically Endangered", "Data Deficient" }, CorrectAnswerIndex = 2, Explanation = "Critically Endangered is the highest risk category before Extinct in the Wild and Extinct.", RelatedAnimal = "Conservation" },
                new QuizQuestion { Question = "What is habitat fragmentation?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Joining forests together", "Breaking habitat into smaller isolated areas", "Seasonal migration", "Natural camouflage" }, CorrectAnswerIndex = 1, Explanation = "Fragmentation divides continuous habitat into smaller, often isolated patches.", RelatedAnimal = "Habitat Conservation" },
                new QuizQuestion { Question = "Which animal uses a specialised wrist bone like an extra thumb to grip bamboo?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Red panda", "Cheetah", "Blue whale", "Ostrich" }, CorrectAnswerIndex = 0, Explanation = "The red panda has an enlarged wrist bone that functions like a thumb.", RelatedAnimal = "Red Panda" },
                new QuizQuestion { Question = "What is the main ecological role of many large predators?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Regulating prey populations", "Producing all plant nutrients", "Creating rainfall", "Preventing all competition" }, CorrectAnswerIndex = 0, Explanation = "Predators can help regulate prey populations and influence ecosystem balance.", RelatedAnimal = "Tiger" },
                new QuizQuestion { Question = "Which ocean animal is a fish, not a mammal?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Dolphin", "Whale shark", "Blue whale", "Seal" }, CorrectAnswerIndex = 1, Explanation = "The whale shark is the largest fish; whales, dolphins and seals are mammals.", RelatedAnimal = "Whale Shark" },
                new QuizQuestion { Question = "What is the purpose of wildlife corridors?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Separate populations", "Connect habitats for animal movement", "Increase road traffic", "Replace protected areas" }, CorrectAnswerIndex = 1, Explanation = "Wildlife corridors connect habitat patches and support movement and gene flow.", RelatedAnimal = "Wildlife Corridors" },
                new QuizQuestion { Question = "Which of these is an amphibian?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Frog", "Tortoise", "Eagle", "Lizard" }, CorrectAnswerIndex = 0, Explanation = "Frogs are amphibians, with life cycles commonly involving aquatic larvae.", RelatedAnimal = "Frog" },
                new QuizQuestion { Question = "What does an animal's scientific name usually consist of in binomial nomenclature?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Family and order", "Genus and species", "Habitat and diet", "Kingdom and class" }, CorrectAnswerIndex = 1, Explanation = "Binomial nomenclature uses a genus name followed by a specific epithet.", RelatedAnimal = "Taxonomy" },
                new QuizQuestion { Question = "Why are mangrove forests important for coastal wildlife?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "They provide nursery habitat and coastal protection", "They stop all tides", "They contain no salt", "They prevent every storm" }, CorrectAnswerIndex = 0, Explanation = "Mangroves provide habitat and nursery grounds while helping reduce coastal erosion.", RelatedAnimal = "Mangrove Ecosystem" },
                new QuizQuestion { Question = "Which behaviour describes seasonal movement between regions?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Hibernation", "Migration", "Mimicry", "Camouflage" }, CorrectAnswerIndex = 1, Explanation = "Migration is regular movement between areas, often linked to seasons or resources.", RelatedAnimal = "Migratory Birds" },
                new QuizQuestion { Question = "What is poaching?", Category = "Wildlife", Difficulty = "Easy", Options = new[] { "Illegal hunting or capturing of wildlife", "Restoring forests", "Scientific population monitoring", "Releasing rehabilitated animals" }, CorrectAnswerIndex = 0, Explanation = "Poaching is the illegal hunting, capture or killing of wild animals.", RelatedAnimal = "Wildlife Protection" },
                new QuizQuestion { Question = "Which animal is native to the eastern Himalayas and nearby mountain forests?", Category = "Wildlife", Difficulty = "Medium", Options = new[] { "Red panda", "Emperor penguin", "Meerkat", "Kangaroo" }, CorrectAnswerIndex = 0, Explanation = "Red pandas occur in temperate mountain forests of the eastern Himalayas and adjoining regions.", RelatedAnimal = "Red Panda" }
            };

            foreach (var question in questions)
            {
                var filter = Builders<QuizQuestion>.Filter.Eq(q => q.Question, question.Question);
                var update = Builders<QuizQuestion>.Update
                    .SetOnInsert(q => q.Category, question.Category)
                    .SetOnInsert(q => q.Difficulty, question.Difficulty)
                    .SetOnInsert(q => q.Options, question.Options)
                    .SetOnInsert(q => q.CorrectAnswerIndex, question.CorrectAnswerIndex)
                    .SetOnInsert(q => q.Explanation, question.Explanation)
                    .SetOnInsert(q => q.RelatedAnimal, question.RelatedAnimal)
                    .SetOnInsert(q => q.IsActive, true);
                await _context.QuizQuestions.UpdateOneAsync(
                    filter, update, new UpdateOptions { IsUpsert = true });
            }

            var total = await _context.QuizQuestions.CountDocumentsAsync(q => q.IsActive);
            Console.WriteLine($"Quiz question bank checked: {questions.Count} curated questions; {total} active questions available.");
        }

        private async Task SeedVideosAsync()
        {
            long count = await _context.EducationalVideos.CountDocumentsAsync(
                FilterDefinition<EducationalVideo>.Empty);

            if (count > 0)
            {
                Console.WriteLine("Videos already exist. Skipping seed.");
                return;
            }

            List<EducationalVideo> videos = new()
            {
                new EducationalVideo
                {
                    Title = "Wildlife Conservation",
                    Description = "Learn why wildlife conservation is important for protecting biodiversity.",
                    Category = "Conservation",
                    VideoUrl = "",
                    ThumbnailUrl = "",
                    Duration = "",
                    Source = "YouTube",
                    IsFeatured = true
                },

                new EducationalVideo
                {
                    Title = "Amazing Animal Adaptations",
                    Description = "Explore how animals adapt to their environments and survive in the wild.",
                    Category = "Wildlife",
                    VideoUrl = "",
                    ThumbnailUrl = "",
                    Duration = "",
                    Source = "YouTube",
                    IsFeatured = false
                }
            };

            await _context.EducationalVideos.InsertManyAsync(videos);

            Console.WriteLine($"{videos.Count} educational videos inserted.");
        }
    }
}