# Blog API

A simple REST API for managing blog posts built with Node.js, Express, and MongoDB.

## Features

- Get all blogs
- Create new blogs
- Auto-generated slugs
- MongoDB integration
- CORS enabled

## API Endpoints

### GET /
Health check endpoint

### GET /blogs
Get all blog posts

### POST /blogs
Create a new blog post

#### Request Body:
```json
{
  "id": 1,
  "title": "Blog Title",
  "excerpt": "Brief description",
  "content": "<p>HTML content</p>",
  "author": {
    "name": "Author Name",
    "title": "Author Title",
    "bio": "Author bio",
    "image": "image_url"
  },
  "date": "2024-01-15",
  "readTime": "5 min read",
  "category": "Category",
  "tags": ["tag1", "tag2"],
  "image": "image_url",
  "relatedPosts": [2, 3]
}
```

## Environment Variables

- `PORT`: Server port (default: 3000)
- `MONGODB_URI`: MongoDB connection string

## Local Development

1. Install dependencies: `npm install`
2. Start server: `npm start`
3. API will be available at `http://localhost:3000`

## Deployment

This API can be deployed to Vercel, Railway, Render, or any Node.js hosting platform.