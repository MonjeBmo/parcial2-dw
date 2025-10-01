import fs from "fs";
import { Articulo } from "../models/Articulo.js";

// helper
function _notEmpty(value) {
  return typeof value === "string" && value.trim().length > 0;
}


export async function crearArticulo(req, res) {
  try {
    const { titulo, contenido } = req.body;

    if (!_notEmpty(titulo) || !_notEmpty(contenido)) {
      if (req.file) {
        try { fs.unlinkSync(req.file.path); } catch {}
      }
      return res.status(400).json({
        ok: false,
        error: "El título y el contenido son obligatorios y no pueden estar vacíos."
      });
    }

    const articulo = new Articulo({
      titulo: titulo.trim(),
      contenido: contenido.trim(),
      imagen: req.file ? `/uploads/${req.file.filename}` : null
      
    });

    const saved = await articulo.save();
    return res.status(201).json({ ok: true, msg: "Artículo creado", data: saved });
  } catch (err) {
    console.error("Error crearArticulo:", err);
    return res.status(500).json({ ok: false, error: "Error interno del servidor" });
  }
}

export async function listarArticulos(req, res) {
  try {
    const page = Math.max(parseInt(req.query.page ?? "1", 10), 1);
    const pageSize = Math.min(Math.max(parseInt(req.query.pageSize ?? "10", 10), 1), 50);
    const q = (req.query.q || "").toString().trim();

    const filter = q
      ? {
          $or: [
            { titulo:   { $regex: q, $options: "i" } },
            { contenido:{ $regex: q, $options: "i" } }
          ]
        }
      : {};

    const [items, total] = await Promise.all([
      Articulo.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * pageSize)
        .limit(pageSize),
      Articulo.countDocuments(filter)
    ]);

    return res.json({
      ok: true,
      data: items,
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize)
    });
  } catch (err) {
    console.error("Error listarArticulos:", err);
    return res.status(500).json({ ok: false, error: "Error interno del servidor" });
  }
}

/**
 * (Opcional) GET /api/articulos/:id
 */
export async function obtenerArticulo(req, res) {
  try {
    const { id } = req.params;
    const art = await Articulo.findById(id);
    if (!art) return res.status(404).json({ ok: false, error: "No encontrado" });
    return res.json({ ok: true, data: art });
  } catch (err) {
    console.error("Error obtenerArticulo:", err);
    return res.status(500).json({ ok: false, error: "Error interno del servidor" });
  }
}
