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
            long count = await _context.Animals.CountDocumentsAsync(
                FilterDefinition<Animal>.Empty);

            if (count > 0)
            {
                Console.WriteLine("Animals already exist. Skipping seed.");
                return;
            }

            List<Animal> animals = new()
            {
                new Animal
                {
                    Name = "Bengal Tiger",
                    ScientificName = "Panthera tigris tigris",
                    Category = "Mammal",
                    Habitat = "Tropical Forest",
                    Region = "India",
                    Diet = "Carnivore",
                    ConservationStatus = "Endangered",
                    Description = "The Bengal tiger is a powerful wild cat known for its distinctive orange coat and black stripes.",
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
                    ScientificName = "Loxodonta africana",
                    Category = "Mammal",
                    Habitat = "Savanna",
                    Region = "Africa",
                    Diet = "Herbivore",
                    ConservationStatus = "Endangered",
                    Description = "The African elephant is the largest living land animal and is known for its intelligence and social behavior.",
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
                    ScientificName = "Balaenoptera musculus",
                    Category = "Mammal",
                    Habitat = "Ocean",
                    Region = "Worldwide Oceans",
                    Diet = "Krill",
                    ConservationStatus = "Endangered",
                    Description = "The blue whale is the largest animal known to have ever lived on Earth.",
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
                    ScientificName = "Ailurus fulgens",
                    Category = "Mammal",
                    Habitat = "Temperate Forest",
                    Region = "Himalayas",
                    Diet = "Omnivore",
                    ConservationStatus = "Endangered",
                    Description = "The red panda is a small tree-dwelling mammal with reddish fur and a long bushy tail.",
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
                    ScientificName = "Raphus cucullatus",
                    Category = "Bird",
                    Habitat = "Island Forest",
                    Region = "Mauritius",
                    Diet = "Omnivore",
                    ConservationStatus = "Extinct",
                    Description = "The dodo was a flightless bird that lived on Mauritius and became extinct during the late seventeenth century.",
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
                }
            };

            await _context.Animals.InsertManyAsync(animals);

            Console.WriteLine($"{animals.Count} animals inserted.");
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
            long count = await _context.QuizQuestions.CountDocumentsAsync(
                FilterDefinition<QuizQuestion>.Empty);

            if (count > 0)
            {
                Console.WriteLine("Quiz questions already exist. Skipping seed.");
                return;
            }

            List<QuizQuestion> questions = new()
            {
                new QuizQuestion
                {
                    Question = "Which is the largest living land animal?",
                    Category = "Wildlife",
                    Difficulty = "Easy",
                    Options = new[]
                    {
                        "Lion",
                        "African Elephant",
                        "Giraffe",
                        "Rhino"
                    },
                    CorrectAnswerIndex = 1,
                    Explanation = "The African elephant is the largest living land animal.",
                    RelatedAnimal = "African Elephant"
                },

                new QuizQuestion
                {
                    Question = "What is the main diet of a blue whale?",
                    Category = "Marine Life",
                    Difficulty = "Easy",
                    Options = new[]
                    {
                        "Fish",
                        "Seaweed",
                        "Krill",
                        "Squid"
                    },
                    CorrectAnswerIndex = 2,
                    Explanation = "Blue whales primarily feed on tiny shrimp-like animals called krill.",
                    RelatedAnimal = "Blue Whale"
                },

                new QuizQuestion
                {
                    Question = "Where did the dodo originally live?",
                    Category = "Extinct Species",
                    Difficulty = "Easy",
                    Options = new[]
                    {
                        "India",
                        "Mauritius",
                        "Australia",
                        "Madagascar"
                    },
                    CorrectAnswerIndex = 1,
                    Explanation = "The dodo was native to the island of Mauritius.",
                    RelatedAnimal = "Dodo"
                }
            };

            await _context.QuizQuestions.InsertManyAsync(questions);

            Console.WriteLine($"{questions.Count} quiz questions inserted.");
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