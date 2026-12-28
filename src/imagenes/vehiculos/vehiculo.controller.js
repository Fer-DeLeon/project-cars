import { obtenerTodos, obtenerPorId, crear, modificar } from "./vehiculo.service.js";

export const obtenerVehiculosApi = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const tipo = req.query.tipo || 'todos';

        let tipoFiltro = tipo;
        if (tipo === 'autos') tipoFiltro = 'auto';
        if (tipo === 'motos') tipoFiltro = 'moto';

        const resultado = await obtenerTodos(page, limit, tipoFiltro);
        
        res.json({
            vehiculos: resultado.rows,
            total: resultado.count,
            totalPaginas: Math.ceil(resultado.count / limit),
            paginaActual: page
        });
    } catch (error) {
        next(error);
    }
};


export const obtenerVehiculoPorIdApi = async (req, res, next) => {
    try {
        const { id } = req.params;
        const vehiculo = await obtenerPorId(id);

        if (!vehiculo) {
            return res.status(404).json({ error: "Vehículo no encontrado" });
        }

        res.json(vehiculo);
    } catch (error) {
        next(error);
    }
};


export const crearVehiculoApi = async (req, res, next) => {
    try {
        const { marca, modelo, precio, fechaSalida, tipo, activo } = req.body;
        const imagen = req.file?.filename ?? null;
        const esActivo = activo === 'true' || activo === true;

        const nuevoVehiculo = await crear({
            marca,
            modelo,
            precio,
            fechaSalida,
            tipo,
            imagen,
            activo: esActivo
        });

        res.status(201).json(nuevoVehiculo);
    } catch (error) {
        next(error);
    }
};


export const modificarVehiculoApi = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { marca, modelo, precio, fechaSalida, tipo, activo } = req.body;
        
        let datosActualizados = { marca, modelo, precio, fechaSalida, tipo };
        
        if (activo !== undefined) {
            datosActualizados.activo = activo === 'true' || activo === true;
        }
        if (req.file) {
            datosActualizados.imagen = req.file.filename;
        }

        await modificar(id, datosActualizados);
        res.json({ mensaje: "Vehículo actualizado correctamente" });
    } catch (error) {
        next(error);
    }
};


export const eliminarVehiculoApi = async (req, res, next) => {
    try {
        const { id } = req.params;
        
        await modificar(id, { activo: false });
        
        res.json({ mensaje: "Vehículo dado de baja correctamente" });
    } catch (error) {
        next(error);
    }
};