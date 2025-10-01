import mongoose from "mongoose";
import moment from "moment";
import validator from "validator";

const ArticuloSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, "El título es obligatorio"],
      trim: true,
      validate: {
        validator: (v) => !validator.isEmpty(v.trim()),
        message: "El título no puede estar vacío"
      }
    },
    contenido: {
      type: String,
      required: [true, "El contenido es obligatorio"],
      trim: true,
      validate: {
        validator: (v) => validator.isLength(v.trim(), { min: 1 }),
        message: "El contenido debe tener al menos 1 carácter"
      }
    },
    fecha: {
      type: Date,
      default: () => moment().toDate()
    },
    imagen: {
      type: String,
      default: null,
      validate: {
        validator: function (v) {
          // solo validar si hay valor
          return v === null || validator.isURL(v) || validator.isLength(v, { min: 5 });
        },
        message: "La imagen debe ser una URL válida o una ruta no vacía"
      }
    }
  },
  { timestamps: true }
);

export const Articulo = mongoose.model("Articulo", ArticuloSchema);
