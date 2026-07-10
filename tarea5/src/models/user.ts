import mongoose, { Document, Schema } from "mongoose";
import bcrypt from "bcrypt";

// interfaz para el usuario
export interface IUser extends Document { // se extiende con Document porque tambien tendremos lo que tiene un documento en mongoose (ej: _id)
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// reglas de validacion ( la mayoria reutilizada de web1  )
const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "El nombre es requerido"],
    },
    email: {
      type: String,
      required: [true, "El email es requerido"],
      unique: true, // no se aceptaran emails repetidos
      match: [/^\S+@\S+\.\S+$/, "El formato del email no es válido"], // formato tradicional de email ( formula reutilizada de web1 )
    },
    password: {
      type: String,
      required: [true, "La contraseña es requerida"],
      minlength: [8, "La contraseña debe tener al menos 8 caracteres"], // verificamos que cumpla para ya despues encriptarla
    },
    role: {
      type: String,
      enum: ["user", "admin"], // solo alguno de estos dos roles
      default: "user", // por default le ponemos user
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // se agrega createdAt y updatedAt automaticamente con esto 
  }
);

// Antes de guardar el documento encriptamos la contraseña
userSchema.pre("save", async function () { // antes de que se suba el documento corremos esta funcion (pre("save"))
  if (!this.isModified("password")) { // si estamos actualizando algo y ya esta la contraseña se salta todo
    return;
  }
  // si apenas creamos el documento encriptamos
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model<IUser>("User", userSchema); // creamos el modelo para exportarlo y usarlo en controllers

export default User;