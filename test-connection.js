import mongoose from "mongoose";

// Test MongoDB connection
const testConnection = async () => {
    const connectionString = process.argv[2] || "mongodb+srv://hammakara51_db_user:Bnvz3GIRWhjDh7Gf@cluster0.ximci8l.mongodb.net/mydb?retryWrites=true&w=majority";

    console.log("🔄 Testing MongoDB connection...");
    console.log("Connection string:", connectionString.replace(/:[^:@]+@/, ":****@"));

    try {
        await mongoose.connect(connectionString, {
            serverSelectionTimeoutMS: 10000,
        });
        console.log("✅ SUCCESS! MongoDB connected");
        console.log("Database:", mongoose.connection.name);
        process.exit(0);
    } catch (error) {
        console.error("❌ FAILED:", error.message);
        console.log("\nPossible issues:");
        console.log("1. Wrong password");
        console.log("2. IP not whitelisted (you already fixed this ✅)");
        console.log("3. Cluster is paused - check MongoDB Atlas");
        console.log("4. Network/firewall blocking connection");
        console.log("\nTo get correct connection string:");
        console.log("MongoDB Atlas → Database → Connect → Connect your application");
        process.exit(1);
    }
};

testConnection();
