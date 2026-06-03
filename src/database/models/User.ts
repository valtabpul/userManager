import { Schema, model, models, Model } from "mongoose";

// El esquema define la estructura que tendrán nuestros usuarios en la base de datos de MongoDB
const UserSchema = new Schema({
  name: {
    type: String,
    required: [true, "El nombre es obligatorio"],
  },
  email: {
    type: String,
    required: [true, "El correo electrónico es obligatorio"],
    unique: true, // Esto evita que existan correos duplicados en el sistema
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, "La contraseña es obligatoria"],
  },
  role: {
    type: String,
    enum: ["admin", "user"], // Solo permitimos estos dos roles en la aplicación
    default: "user",
  }
}, {
  timestamps: true // Esto agrega automáticamente campos comocreatedAt y updatedAt
});

// En Next.js, por el comportamiento de recarga de código (hot reload),
// debemos validar si el modelo ya existe en Mongoose antes de compilarlo nuevamente.
const User = models.User || model("User", UserSchema);

export default User;
