import mongoose from "mongoose";

// Declaramos un estado global para mantener la conexión en Next.js
let isConnected = false;

const conectionDB = async () => {
  // Si ya estamos conectados, no volvemos a conectar
  if (isConnected) {
    console.log("Reutilizando conexión activa con MongoDB");
    return;
  }

  try {
    const DBConection = process.env.MONGOURI;
    
    if (!DBConection) {
      throw new Error("La variable MONGOURI no está definida en .env.local");
    }

    // Intentamos conectar
    const db = await mongoose.connect(DBConection);
    
    // Cambiamos el estado si la conexión fue exitosa
    isConnected = db.connections[0].readyState === 1;
    console.log("DB Online: Conexión establecida con éxito");
  } catch (err: any) {
    console.error("Error al conectar a MongoDB:", err.message);
    // Lanzamos el error para que la API lo detecte y no se quede colgada
    throw new Error("No se pudo conectar a la base de datos: " + err.message);
  }
};

export default conectionDB;
