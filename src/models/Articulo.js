import mongoose from "mongoose";
import moment from "moment";

const ArticuloSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, "El título es obligatorio"],
      trim: true,
      minlength: [1, "El título no puede estar vacío"]
    },
    contenido: {
      type: String,
      required: [true, "El contenido es obligatorio"],
      trim: true,
      minlength: [1, "El contenido no puede estar vacío"]
    },
    fecha: {
      type: Date,
      default: () => moment().toDate() 
    },
    imagen: {
      type: String, 
      default: null
    }
  },
  { timestamps: true } 
);

export const Articulo = mongoose.model("Articulo", ArticuloSchema);
