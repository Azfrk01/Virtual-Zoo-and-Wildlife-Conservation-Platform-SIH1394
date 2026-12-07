using MongoDB.Driver;
using VirtualZoo.API.Models.Animals;
using VirtualZoo.API.Models.Habitats;
using VirtualZoo.API.Models.Users;
using VirtualZoo.API.Models.Quizzes;
using VirtualZoo.API.Models.Learning;
using VirtualZoo.API.Models.Analytics;

namespace VirtualZoo.API.Data
{
    public class MongoDbContext
    {
        private readonly IMongoDatabase _database;

        public MongoDbContext(IConfiguration configuration)
        {
            string connectionString = configuration["MongoDB:ConnectionString"]!;
            string databaseName = configuration["MongoDB:DatabaseName"]!;

            MongoClient client = new MongoClient(connectionString);
            _database = client.GetDatabase(databaseName);
        }

        public IMongoCollection<Animal> Animals =>
            _database.GetCollection<Animal>("Animals");

        public IMongoCollection<Habitat> Habitats =>
            _database.GetCollection<Habitat>("Habitats");

        public IMongoCollection<User> Users =>
            _database.GetCollection<User>("Users");

        public IMongoCollection<Favorite> Favorites =>
            _database.GetCollection<Favorite>("Favorites");

        public IMongoCollection<QuizQuestion> QuizQuestions =>
            _database.GetCollection<QuizQuestion>("QuizQuestions");

        public IMongoCollection<QuizResult> QuizResults =>
            _database.GetCollection<QuizResult>("QuizResults");

        public IMongoCollection<QuizAttempt> QuizAttempts =>
            _database.GetCollection<QuizAttempt>("QuizAttempts");

        public IMongoCollection<GamificationProfile> GamificationProfiles =>
            _database.GetCollection<GamificationProfile>("GamificationProfiles");
        public IMongoCollection<DailyChallengeCompletion> DailyChallengeCompletions =>
            _database.GetCollection<DailyChallengeCompletion>("DailyChallengeCompletions");

        public IMongoCollection<EducationalVideo> EducationalVideos =>
            _database.GetCollection<EducationalVideo>("EducationalVideos");

        public IMongoCollection<SavedHabitat> SavedHabitats =>
            _database.GetCollection<SavedHabitat>("SavedHabitats");

        public IMongoCollection<ChatbotUsageEvent> ChatbotUsageEvents =>
            _database.GetCollection<ChatbotUsageEvent>("ChatbotUsageEvents");

    }
}