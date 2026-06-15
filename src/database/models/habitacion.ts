import { Schema, model } from "mongoose";

const HabitacionSchema = new Schema(
  {
    numero: {
      type: String,
      required: true,
    },

    hotel: {
      type: Schema.Types.ObjectId,
      ref: "Hotel",
      required: true,
    },

    tipoHabitacion: {
      type: Schema.Types.ObjectId,
      ref: "TipoHabitacion",
      required: true,
    },

    piso: {
      type: Number,
      required: true,
    },

    precio: {
      type: Number,
      required: true,
    },

    estado: {
      type: String,
      enum: ["Disponible", "Ocupada", "Mantenimiento"],
      default: "Disponible",
    },
  },
  {
    timestamps: true,
  }
);

export default model("Habitacion", HabitacionSchema);