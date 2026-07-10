import mongoose from "mongoose";

export const connectDB = async (): Promise<void> => { // funcion con async await como ya la hemos manejado
  try {
    const mongoUri = process.env.MONGO_URI; // usamos la uri de .env

    if (!mongoUri) {
      throw new Error("MONGO_URI no definido"); // por si no lo tenemos en el .env
    }

    await mongoose.connect(mongoUri);

    console.log("Conectado a MongoDB correctamente");
  } catch (error) {
    console.error("Error al conectar a MongoDB:", error);
  }
};