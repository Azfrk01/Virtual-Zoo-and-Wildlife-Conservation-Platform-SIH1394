using MongoDB.Bson;
using MongoDB.Driver;

namespace VirtualZoo.API.Services
{
    public class MongoDbService
    {
        private readonly IMongoDatabase _database;

        public MongoDbService(IConfiguration configuration)
        {
            var connectionString =
                configuration["MongoDB:ConnectionString"];

            var databaseName =
                configuration["MongoDB:DatabaseName"];

            if (string.IsNullOrWhiteSpace(connectionString))
            {
                throw new Exception(
                    "MongoDB connection string is missing."
                );
            }

            if (string.IsNullOrWhiteSpace(databaseName))
            {
                throw new Exception(
                    "MongoDB database name is missing."
                );
            }

            var client = new MongoClient(connectionString);

            _database = client.GetDatabase(databaseName);
        }

        public IMongoDatabase Database
        {
            get { return _database; }
        }

        public async Task<bool> CheckConnectionAsync()
{
    try
    {
        await _database.RunCommandAsync<BsonDocument>(
            new BsonDocument("ping", 1)
        );

        Console.WriteLine("MongoDB ping successful!");

        return true;
    }
    catch (Exception ex)
    {
        Console.WriteLine("MongoDB connection error:");
        Console.WriteLine(ex.GetType().Name);
        Console.WriteLine(ex.Message);

        return false;
    }
}
    }
}