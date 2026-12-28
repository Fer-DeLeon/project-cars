import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import Vehiculo from "./vehiculo.model.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function obtenerTodos(pagina = 1, limite = 10, tipoFiltro = 'todos') {
    const offset = (pagina - 1) * limite;
    const whereClause = tipoFiltro !== 'todos' ? { tipo: tipoFiltro } : {};

    return await Vehiculo.findAndCountAll({
        where: whereClause, 
        limit: limite,      
        offset: offset      
    });
}

export async function obtenerPorId(id) {
    return await Vehiculo.findByPk(id);
}

export async function crear(datos) {
    return await Vehiculo.create(datos);
}

export async function modificar(id, datosActualizados) {
    const vehiculo = await Vehiculo.findByPk(id);
    if (!vehiculo) return null;

    if (datosActualizados.imagen && vehiculo.imagen) {
        const rutaVieja = path.join(__dirname, `../imagenes/vehiculos/`, vehiculo.imagen);
        await fs.unlink(rutaVieja).catch(() => {});
    }

    if (!datosActualizados.imagen) {
        delete datosActualizados.imagen;
    }

    return await Vehiculo.update(datosActualizados, { where: { id } });
}

// Borrado físico real por si es necesario.
export async function eliminarFisicamente(id) {
    const vehiculo = await Vehiculo.findByPk(id);
    if (!vehiculo) return null;

    if (vehiculo.imagen) {
        const rutaImagen = path.join(__dirname, `../imagenes/vehiculos/`, vehiculo.imagen);
        await fs.unlink(rutaImagen).catch(() => {});
    }

    return await Vehiculo.destroy({ where: { id } });
}