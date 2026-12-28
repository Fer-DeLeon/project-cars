import z from 'zod';

export const validarUsuarioACrear = (req, res, next) => {
    const UsuarioValidador = z.object({
        nombre: z.string(),
        email: z.string().email(),
        password: z.string().min(6),
        rol: z.enum(['admin', 'tester']).optional(),
    });

    UsuarioValidador.parse(req.body);
    next();
};