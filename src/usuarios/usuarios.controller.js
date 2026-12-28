import * as usuarioService from './usuario.service.js';

export const crearUsuario = async (req, res) => {
    try {
        const { nombre, email, password, rol } = req.body;
        const usuario = await usuarioService.crear({ nombre, email, password, rol });
        res.status(201).json({ mensaje: "Usuario creado correctamente", id: usuario.id });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al crear el usuario" });
    }
};