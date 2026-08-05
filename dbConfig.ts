import mongoose from "mongoose";

const url =
  "mongodb+srv://manojkumar25071992_db_user:sdZYUS5hhLNIyp5s@cluster0.vavthfc.mongodb.net/?appName=Cluster0";
const connectDB = () => {
  try {
    mongoose.connect(url);
    mongoose.connection.on("connected", () => {
      console.log("MongoDB connected");
    });
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
  }
};

export default connectDB;
