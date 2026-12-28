import { Router } from 'express';
import * as ventasController from './ventas.controller.js';
import { generarExcelVentas } from './venta.service.js';

const router = Router();

router.get('/', ventasController.obtenerVentas);

router.post('/', ventasController.crearVenta);

router.get('/descargar-excel', async (req, res) => {
    try {
        const bufferExcel = await generarExcelVentas();

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=Reporte_Ventas_ProjectCars.xlsx');

        res.send(bufferExcel);
        
    } catch (error) {
        console.error("Error al generar Excel:", error);
        res.status(500).send("Error interno al generar el reporte de ventas");
    }
});

export default router;