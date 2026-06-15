import { Schema, model } from "mongoose";

const TipoHabitacionSchema = new Schema(
  {
    nombre_tipo: {
      type: String,
      required: true,
    },
    capacidad: {
      type: Number,
      required: true,
    },
    descripcion: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default model("TipoHabitacion", TipoHabitacionSchema);