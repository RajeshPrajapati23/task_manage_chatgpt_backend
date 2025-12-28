import mongoose from "mongoose";

export const connectDb = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
  } catch (error) {
    console.error("error connecting mongoDB", error.message);
    throw new Error("error connecting mongoDB");
  }
};
