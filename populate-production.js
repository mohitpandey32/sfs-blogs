const mongoose = require('mongoose');
const { blogs: sampleBlogs } = require('./init/data');
const Blog = require('./models/schema');

// Production MongoDB URI
const mongoUri = 'mongodb+srv://mohit123:Mohit5566@cluster0.17p1uks.mongodb.net/blogs?retryWrites=true&w=majority&appName=Cluster0';

async function populateProduction() {
    try {
        console.log('🔌 Connecting to production database...');
        await mongoose.connect(mongoUri);
        console.log('✅ Connected to production MongoDB Atlas');
        
        // Check if blogs already exist
        const existingBlogs = await Blog.find({});
        console.log(`📊 Found ${existingBlogs.length} existing blogs`);
        
        if (existingBlogs.length > 0) {
            console.log('🗑️  Clearing existing blogs...');
            await Blog.deleteMany({});
            console.log('✅ Cleared existing blogs');
        }
        
        console.log('📝 Inserting blog data...');
        const insertResult = await Blog.insertMany(sampleBlogs);
        console.log(`✅ Successfully inserted ${insertResult.length} blogs:`);
        
        // Log each inserted blog
        insertResult.forEach((blog, index) => {
            console.log(`   ${index + 1}. ${blog.title} (ID: ${blog.id})`);
        });
        
        // Verify the data
        const finalCount = await Blog.countDocuments();
        console.log(`📊 Total blogs in production database: ${finalCount}`);
        
        console.log('🎉 Production database populated successfully!');
        
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
        
    } catch (error) {
        console.error('❌ Error populating production database:');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        
        if (error.code === 11000) {
            console.error('🔄 Duplicate key error - some blogs may already exist');
        }
        
        process.exit(1);
    }
}

populateProduction();