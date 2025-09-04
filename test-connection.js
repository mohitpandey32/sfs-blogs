const mongoose = require("mongoose");

// Update this with your correct credentials
const mongoUri =
  "mongodb+srv://mohit123:Mohit5566@cluster0.17p1uks.mongodb.net/blogs?retryWrites=true&w=majority&appName=Cluster0";

async function testConnection() {
  try {
    console.log("Attempting to connect to MongoDB...");
    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB connection successful!");

    // Test if we can access the database
    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();
    console.log(
      "📁 Available collections:",
      collections.map((c) => c.name)
    );

    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection failed:");
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);

    if (error.name === "MongoServerError") {
      console.error("🔐 This might be an authentication issue");
    } else if (error.name === "MongoNetworkError") {
      console.error("🌐 This might be a network/firewall issue");
    }
  }
}

testConnection();
