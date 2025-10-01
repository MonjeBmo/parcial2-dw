import mongoose from "mongoose";

export async function connectDB(uri) {
  try {
    await mongoose.connect(uri, {
      // opciones modernas por defecto en Mongoose 8
    });
    console.log("MongoDB conectado:", mongoose.connection.name);
  } catch (err) {
    console.error("Error conectando a MongoDB:", err.message);
    process.exit(1);
  }
}
