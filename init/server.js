const mongoose = require("mongoose");

const { blogs: sampleBlogs } = require('./data');

const blogs = require("../models/schema");

main().then(() => {
    console.log("connection successfully established")
}).catch(err => console.log(err));


async function main() {
  const mongoUri = 'mongodb+srv://mohit123:Mohit5566@cluster0.17p1uks.mongodb.net/blogs?retryWrites=true&w=majority&appName=Cluster0';
  await mongoose.connect(mongoUri);
}

const initDB = async () => {
    try {
        console.log("🗑️  Clearing existing data...");
        const deleteResult = await blogs.deleteMany({});
        console.log(`Deleted ${deleteResult.deletedCount} existing blogs`);
        
        console.log("📝 Inserting new blog data...");
        const insertResult = await blogs.insertMany(sampleBlogs);
        console.log(`✅ Successfully inserted ${insertResult.length} blogs:`);
        
        // Log each inserted blog
        insertResult.forEach((blog, index) => {
            console.log(`   ${index + 1}. ${blog.title} (ID: ${blog.id})`);
        });
        
        console.log("🎉 Database initialization completed successfully!");
        
        // Close the connection
        await mongoose.connection.close();
        console.log("🔌 Database connection closed");
        
    } catch (error) {
        console.error("❌ Error during database initialization:");
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);
        
        if (error.code === 11000) {
            console.error("🔄 Duplicate key error - some blogs may already exist");
        }
        
        process.exit(1);
    }
} 

initDB();

