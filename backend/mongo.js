require("dotenv").config();
const mongoose = require("mongoose");

const MONGO_URI =
  process.env.MONGODB_URI ||
  process.env.MONGO_URI ||
  "mongodb://127.0.0.1:27017/tienda_nosql";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    const modo =
      process.env.MONGODB_URI || process.env.MONGO_URI
        ? "MongoDB Atlas"
        : "MongoDB Local";
    console.log(`Conexión exitosa con la BD de NoSQL: ${modo}`);
  })
  .catch((error) => {
    console.error("Error al conectar con la BD de NoSQL", error.message);
  });

const resenaSchema = new mongoose.Schema({
  producto: {
    type: String,
    required: true,
    trim: true,
  },
  cliente: {
    type: String,
    required: true,
    trim: true,
  },
  calificacion: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comentario: {
    type: String,
    required: true,
    trim: true,
  },
  etiquetas: {
    type: [String],
    default: [],
  },
  detalles: {
    pros: { type: String, default: "", trim: true },
    contras: { type: String, default: "", trim: true },
  },
  fecha: {
    type: Date,
    default: Date.now,
  },
});

const Resena = mongoose.model("Resena", resenaSchema, "resena");

module.exports = Resena;