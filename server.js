import express from "express";
import mongoose from "mongoose";
import productRoutes from "./routes/productRoutes.js";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "*", // for development only
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// make uploads public
app.use("/uploads", express.static("uploads"));

const connectDB = async () => {
  try {
    console.log("🔄 Attempting to connect to MongoDB Atlas...");
    const mongoURI = process.env.MONGODB_URI || "mongodb+srv://hammakara51_db_user:Bnvz3GIRWhjDh7Gf@cluster0.ximci8l.mongodb.net/mydb?retryWrites=true&w=majority";

    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    console.log("\n⚠️  Server will continue without database.");
    console.log("\n💡 Please check:");
    console.log("   1. MongoDB Atlas cluster is ACTIVE (not paused)");
    console.log("   2. IP whitelist includes 0.0.0.0/0");
    console.log("   3. Database user credentials are correct");
    console.log("   4. Connection string is correct");
  }
};
connectDB();

// Health check endpoint for Vercel
app.get("/", (req, res) => {
  res.json({
    message: "🚀 OmniCore PC Store API",
    status: "running",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  });
});

app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

// Export for Vercel
export default app;
