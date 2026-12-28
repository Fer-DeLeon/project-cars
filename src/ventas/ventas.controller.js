import * as ventaService from './venta.service.js';

export const obtenerVentas = async (req, res) => {
    try {
        const ventas = await ventaService.traerTodasLasVentas();
        
        res.status(200).json({
            exito: true,
            mensaje: "Listado de ventas obtenido correctamente.",
            ventas: ventas
        });
    } catch (error) {
        console.error("Error en obtenerVentas (Controller):", error);
        res.status(500).json({ 
            exito: false, 
            error: "Hubo un problema interno al cargar las ventas." 
        });
    }
};

export const crearVenta = async (req, res) => {
    try {
        const datosVenta = req.body;
        const nuevaVenta = await ventaService.registrarVenta(datosVenta);

        res.status(201).json({
            exito: true,
            mensaje: "Venta registrada con éxito.",
            venta: nuevaVenta
        });
    } catch (error) {
        console.error("Error en crearVenta (Controller):", error);
        res.status(500).json({ 
            exito: false, 
            error: "No se pudo registrar la venta. Verifique los datos." 
        });
    }
};

export const descargarExcelVentas = async (req, res) => {
    try {
        const bufferExcel = await ventaService.generarExcelVentas();

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=Reporte_Ventas_ProjectCars.xlsx');

        res.status(200).send(bufferExcel);
    } catch (error) {
        console.error("Error en descargarExcelVentas (Controller):", error);
        res.status(500).json({ 
            exito: false, 
            error: "Ocurrió un error al generar el archivo Excel." 
        });
    }
};