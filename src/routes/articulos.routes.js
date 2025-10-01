// src/routes/articulos.routes.js
import { Router } from "express";
import multer from "multer";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

import { crearArticulo, listarArticulos, obtenerArticulo } from "../controllers/articulo.controller.js";

const router = Router();

const uploadDir = new URL("../uploads", import.meta.url);
const uploadPath = fileURLToPath(uploadDir);
if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadPath),
  filename: (_, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname || "");
    cb(null, `articulo-${unique}${ext}`);
  }
});
const upload = multer({ storage });

// --- Endpoints ---
router.get("/articulos", listarArticulos);               
router.get("/articulos/:id", obtenerArticulo);           
router.post("/articulo", upload.single("imagen"), crearArticulo); 

export default router;
