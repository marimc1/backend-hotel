import { Schema, model } from "mongoose";

const UsuarioSchema = new Schema(
  {
    nombre_usuario: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    rol: {
      type: String,
      enum: ["Administrador", "Recepcionista"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default model("Usuario", UsuarioSchema);