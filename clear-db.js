const mongoose = require('mongoose');
const Blog = require('./models/schema');

const mongoUri = 'mongodb+srv://mohit123:Mohit5566@cluster0.17p1uks.mongodb.net/blogs?retryWrites=true&w=majority&appName=Cluster0';

async function clearDatabase() {
    try {
        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB');
        
        // Drop the entire collection to clear all data and indexes
        await mongoose.connection.db.dropCollection('blogs');
        console.log('✅ Cleared all blog data and indexes');
        
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
    } catch (error) {
        if (error.message.includes('ns not found')) {
            console.log('✅ Collection already empty or doesn\'t exist');
        } else {
            console.error('❌ Error:', error.message);
        }
        await mongoose.connection.close();
    }
}

clearDatabase();