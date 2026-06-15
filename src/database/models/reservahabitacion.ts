import { Schema, model } from "mongoose";

const ReservaHabitacionSchema = new Schema(
  {
    reserva: {
      type: Schema.Types.ObjectId,
      ref: "Reserva",
      required: true,
    },

    habitacion: {
      type: Schema.Types.ObjectId,
      ref: "Habitacion",
      required: true,
    },

    precio_reserva: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default model("ReservaHabitacion", ReservaHabitacionSchema);