import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "QuickMathBlogs",
    });
    console.log(`Database Connected ${conn.connection.host}`);
  } catch (error) {
    console.log(`Database Failed Connected`);
  }
};

export default connectDB;
