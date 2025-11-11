import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Log connection once successfully connected
    mongoose.connection.on("connected", () => {
      console.log("✅ Database Connected");
    });

    // Connect using the environment variable
    await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "quickblog", // specify database name here instead of appending to URI
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
