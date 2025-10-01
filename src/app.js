import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import articulosRouter from "./routes/articulos.routes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api", articulosRouter);
export default app;
