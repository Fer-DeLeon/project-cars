import bcrypt from 'bcrypt';
import UserModel from './usuario.model.js';

export const obtenerTodos = async () => {
    return await UserModel.findAll({ attributes: { exclude: ['password'] } });
};

export const obtenerPorEmail = async (email) => {
    return await UserModel.findOne({ where: { email } });
};

export const crear = async (datosUsuario) => {
    const hash = await bcrypt.hash(datosUsuario.password, 10);
    return await UserModel.create({ ...datosUsuario, password: hash });
};