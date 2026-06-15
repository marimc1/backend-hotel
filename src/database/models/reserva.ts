import { Schema, model } from "mongoose";

const ReservaSchema = new Schema(
  {
    cliente: {
      type: Schema.Types.ObjectId,
      ref: "Cliente",
      required: true,
    },

    usuario: {
      type: Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },

    fecha_reserva: {
      type: Date,
      default: Date.now,
    },

    fecha_inicio: {
      type: Date,
      required: true,
    },

    fecha_fin: {
      type: Date,
      required: true,
    },

    estado_reserva: {
      type: String,
      enum: ["Pendiente", "Confirmada", "Cancelada"],
      default: "Pendiente",
    },
  },
  {
    timestamps: true,
  }
);

export default model("Reserva", ReservaSchema);