# Deployment Instructions

## Option 1: Deploy to Vercel (Recommended)

### Prerequisites:

1. GitHub account
2. MongoDB Atlas account (free)

### Steps:

1. **Push to GitHub:**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**

   - Go to https://vercel.com
   - Sign up with GitHub
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variable: `MONGODB_URI` = your MongoDB Atlas connection string
   - Click Deploy

3. **Your API will be live at:** `https://your-project-name.vercel.app`

## Option 2: Deploy to Railway

1. **Go to Railway:** https://railway.app
2. **Connect GitHub** and select your repo
3. **Add environment variables:**
   - `MONGODB_URI`: Your MongoDB connection string
4. **Deploy automatically**

## Option 3: Deploy to Render

1. **Go to Render:** https://render.com
2. **Create Web Service** from GitHub repo
3. **Settings:**
   - Build Command: `npm install`
   - Start Command: `npm start`
4. **Add environment variable:** `MONGODB_URI`

## Testing Your Deployed API

Once deployed, test with:

```bash
# Health check
curl https://your-api-url.com/

# Get blogs
curl https://your-api-url.com/blogs

# Create blog
curl -X POST https://your-api-url.com/blogs \
  -H "Content-Type: application/json" \
  -d '{"id":1,"title":"Test","excerpt":"Test","content":"Test","author":{"name":"Test"},"date":"2024-01-15"}'
```

## Environment Variables Needed:

- `MONGODB_URI`: Your MongoDB Atlas connection string
- `PORT`: Automatically set by hosting platforms
