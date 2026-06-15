import { Schema, model } from "mongoose";

const PagoSchema = new Schema(
  {
    reserva: {
      type: Schema.Types.ObjectId,
      ref: "Reserva",
      required: true,
      unique: true,
    },

    fecha_pago: {
      type: Date,
      default: Date.now,
    },

    monto: {
      type: Number,
      required: true,
    },

    metodo_pago: {
      type: String,
      enum: ["Efectivo", "Tarjeta", "Transferencia"],
      required: true,
    },

    estado_pago: {
      type: String,
      enum: ["Pendiente", "Pagado", "Anulado"],
      default: "Pendiente",
    },
  },
  {
    timestamps: true,
  }
);

export default model("Pago", PagoSchema);