require('dotenv').config();
const express = require("express");
const cors = require("cors");

const app = express();

const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

const mongoose = require('mongoose');

const allBlogs = require("./models/schema");

// Health check endpoint
app.get("/", (req, res) => {
    res.json({ 
        message: "Blog API is running!", 
        version: "1.0.0",
        endpoints: {
            "GET /blogs": "Get all blogs",
            "POST /blogs": "Create a new blog"
        }
    });
});

main().then(() => {
    console.log("connection successfully established")
}).catch(err => console.log(err));


async function main() {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/blogs';
    await mongoose.connect(mongoUri);
  }
    

  


app.get("/blogs", async (req, res) => {
    try {
        console.log("GET /blogs - Fetching blogs...");
        const blogs = await allBlogs.find({});
        console.log(`Found ${blogs.length} blogs`);
        res.json(blogs);
    } catch (error) {
        console.error("Error fetching blogs:", error);
        res.status(500).json({ error: error.message });
    }
});

  

// POST route to create a new blog
app.post("/blogs", async (req, res) => {
    try {
        const blogData = req.body;
        
        // Validation for required fields
        if (!blogData.title || !blogData.excerpt || !blogData.content || !blogData.author || !blogData.date) {
            return res.status(400).json({ 
                error: "Missing required fields: title, excerpt, content, author, and date are required" 
            });
        }

        // Convert date string to Date object if needed
        if (typeof blogData.date === 'string') {
            blogData.date = new Date(blogData.date);
        }

        const newBlog = new allBlogs(blogData);
        const savedBlog = await newBlog.save();
        res.status(201).json(savedBlog);
    } catch (error) {
        if (error.code === 11000) {
            res.status(400).json({ error: "Blog with this title or ID already exists" });
        } else {
            res.status(400).json({ error: error.message });
        }
    }
});

// Add debugging route
app.get("/debug", async (req, res) => {
    try {
        const count = await allBlogs.countDocuments();
        const mongoUri = process.env.MONGODB_URI ? 'Set' : 'Not set';
        res.json({
            message: "Debug info",
            blogCount: count,
            mongoUri: mongoUri,
            nodeEnv: process.env.NODE_ENV || 'development'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});




app.listen(port, () => {
    console.log(`app is listening at ${port}`);
});

// Export for Vercel
module.exports = app;