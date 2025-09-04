const mongoose = require("mongoose");
const slugify = require("slugify"); // npm install slugify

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
    type: String, // Will store your HTML string
    required: true
  },
  author: {
    type: String,
    default: "Admin"
  },
  authorImage: {
    type: String // URL of author image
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
    type: String // blog thumbnail/cover image
  },
  relatedPosts: {
    type: [Number]
  }
}, { timestamps: true });

// Middleware: generate slug automatically
blogSchema.pre("save", function(next) {
  if (this.isModified("title") && !this.slug) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model("Blog", blogSchema);
