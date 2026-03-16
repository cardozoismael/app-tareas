import { Router } from "express";
import { obtenerTarea,añadirTarea,modificarTarea,eliminarTarea, buscarTarea } from "../routers/router.js";
const router = Router()

router.get("/",obtenerTarea)
router.post("/",añadirTarea)
router.put("/:id",modificarTarea)
router.delete("/:id",eliminarTarea)

router.post("/obtener",buscarTarea)
export default router