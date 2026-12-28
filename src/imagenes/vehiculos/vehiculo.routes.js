import { Router } from "express";
import { 
    obtenerVehiculosApi, 
    obtenerVehiculoPorIdApi, 
    crearVehiculoApi, 
    modificarVehiculoApi, 
    eliminarVehiculoApi 
} from "./vehiculo.controller.js";
import { 
    loggerMW, 
    validarIDMW, 
    validarVehiculoACrear 
} from "./vehiculo.middlewares.js";
import middlewareMulter from "../middlewares/multer.js";

const router = Router();

router.use(loggerMW);

router.get("/", obtenerVehiculosApi);

router.get("/:id", validarIDMW, obtenerVehiculoPorIdApi);


router.post(
    "/", 
    middlewareMulter.single("imagen"), 
    validarVehiculoACrear, 
    crearVehiculoApi
);

router.put(
    "/:id", 
    validarIDMW, 
    middlewareMulter.single("imagen"), 
    modificarVehiculoApi
);

router.delete("/:id", validarIDMW, eliminarVehiculoApi);

export default router;