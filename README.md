# 🖥️ OmniCore PC Store - Backend API

Express.js REST API for PC hardware store with MongoDB Atlas and Vercel deployment support.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create `.env` file:
```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
NODE_ENV=development
```

### 3. Run Development Server
```bash
npm run dev
```

Server runs on: `http://localhost:5000`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/products` | Create product (with image) |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

## 🗄️ MongoDB Setup

1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Create/Resume your cluster
3. Whitelist IP: `0.0.0.0/0`
4. Get connection string
5. Update `.env` file

See `../QUICK_FIX.md` for detailed steps.

## 🚀 Deploy to Vercel

### Prerequisites
- MongoDB Atlas (configured)
- GitHub account
- Vercel account

### Steps
```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main

# 2. Deploy to Vercel
# Go to vercel.com → Import project → Add env vars
```

See `../VERCEL_DEPLOYMENT.md` for detailed guide.

## 📦 Project Structure

```
backend/
├── controllers/
│   └── productController.js    # CRUD logic
├── middlewares/
│   └── upload.js                # Multer config
├── models/
│   └── product.model.js         # MongoDB schema
├── routes/
│   └── productRoutes.js         # API routes
├── uploads/                     # Uploaded images
├── server.js                    # Express app
├── vercel.json                  # Vercel config
├── .env                         # Environment variables
└── package.json
```

## ⚠️ Important for Vercel

- File uploads won't persist (use Cloudinary/S3)
- Add `MONGODB_URI` in Vercel environment variables
- Automatic deployments on git push

## 🔧 Troubleshooting

### MongoDB won't connect
- Check cluster is ACTIVE (not paused)
- Verify IP whitelist (0.0.0.0/0)
- Test connection string

### Vercel deployment fails
- Check environment variables
- Verify `vercel.json` configuration
- Check build logs

## 📝 License

MIT
