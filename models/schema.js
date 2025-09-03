const mongoose = require("mongoose");
const slugify = require("slugify"); // install: npm install slugify

const blogSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    unique: true
  },
  excerpt: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true // HTML string
  },
  
  date: {
    type: Date,
    required: true
  },
  readTime: {
    type: String
  },
  category: {
    type: String
  },
  tags: {
    type: [String]
  },
  image: {
    type: String
  },
  relatedPosts: {
    type: [Number]
  }
}, { timestamps: true });

// Middleware to auto-generate slug from title
blogSchema.pre("save", function(next) {
  if (this.isModified("title")) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model("Blog", blogSchema);
