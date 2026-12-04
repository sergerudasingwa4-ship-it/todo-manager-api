import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "todo_manager_db",
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("mongoDB connection error: ", error.message);
    process.exit(1);
  }
};

export default connectDb;
