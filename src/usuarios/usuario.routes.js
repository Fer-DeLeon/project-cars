import { Router } from 'express';
import { crearUsuario } from './usuarios.controller.js'; 
import { validarUsuarioACrear } from './usuario.middlewares.js';

const usuarioRouter = Router();

usuarioRouter.post('/', validarUsuarioACrear, crearUsuario);

export default usuarioRouter;