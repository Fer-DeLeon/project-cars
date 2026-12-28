import z from "zod";

export const loggerMW = (req, res, next) => {
    console.log(`${req.method} | ${req.url} | ${Date.now()}`);
    next();
};

export const validarIDMW = (req, res, next) => {
    z.coerce.number().int().parse(req.params.id);
    next();
};

export const validarVehiculoACrear = (req, res, next) => {
    const VehiculoValidador = z.object({
        marca: z.string(),
        modelo: z.string(),
        precio: z.coerce.number(),
        imagen: z.string().nullable(), 
        fechaSalida: z.string(), 
        tipo: z.enum(['auto', 'moto']), 
        activo: z.string().optional() 
    });

    const { marca, precio, modelo, fechaSalida, tipo, activo } = req.body;
    const imagen = req.file?.filename ?? null;


    VehiculoValidador.parse({
        marca,
        modelo,
        precio,
        imagen,
        fechaSalida,
        tipo,
        activo
    });

    next();
};