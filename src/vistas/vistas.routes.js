import { Router } from 'express';
import bcrypt from 'bcrypt';
import middlewareMulter from '../middlewares/multer.js';
import * as usuarioService from '../usuarios/usuario.service.js';
import * as autoService from '../vehiculos/vehiculo.service.js';

const router = Router();

router.get("/", (req, res) => res.render("index"));

router.get("/admin/login", (req, res) => {
    res.render("login", { error: null, tipoError: null, emailPrevio: "" });
});

router.post("/admin/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const usuarioEncontrado = await usuarioService.obtenerPorEmail(email);

        if (!usuarioEncontrado) {
            return res.render("login", {
                error: "El correo no está registrado.",
                tipoError: "email",
                emailPrevio: email
            });
        }

        const passwordValida = await bcrypt.compare(password, usuarioEncontrado.password);

        if (!passwordValida) {
            return res.render("login", {
                error: "Contraseña incorrecta.",
                tipoError: "password",
                emailPrevio: email
            });
        }

        res.redirect("/admin/dashboard");
    } catch (error) {
        console.error("Error en el login:", error);
        res.status(500).send("<h1>Error interno del servidor</h1>");
    }
});

router.post("/admin/vehiculo/estado", async (req, res) => {
    try {
        const { id, estadoActual } = req.body;
        const nuevoEstado = estadoActual === 'true' ? false : true;

        await autoService.modificar(id, { activo: nuevoEstado });
        res.redirect(req.get('referer') || '/admin/dashboard');
    } catch (error) {
        console.error("Error al cambiar estado:", error);
        res.status(500).send("<h1>Error al procesar la solicitud</h1>");
    }
});

router.get("/admin/dashboard", async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 8;
        const filtro = req.query.filtro || 'todos';

        let tipoFiltro = filtro;
        if (filtro === 'autos') tipoFiltro = 'auto';
        if (filtro === 'motos') tipoFiltro = 'moto';

        const resultado = await autoService.obtenerTodos(page, limit, tipoFiltro);

        const vehiculosFormateados = resultado.rows.map(v => {
            const json = v.toJSON();
            return {
                ...json,
                tipo: json.tipo === 'auto' ? 'Auto' : 'Moto'
            };
        });

        const totalPaginas = Math.ceil(resultado.count / limit);

        res.render("dashboard", {
            vehiculos: vehiculosFormateados,
            paginaActual: page,
            totalPaginas: totalPaginas,
            filtroActivo: filtro
        });
    } catch (error) {
        console.error("Error al cargar el dashboard:", error);
        res.status(500).send("<h1>Error al cargar el panel de control</h1>");
    }
});

router.get("/admin/agregar-producto", (req, res) => {
    res.render("agregar-producto", { modoEdicion: false, producto: null });
});

router.get("/admin/vehiculo/editar/:tipo/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await autoService.obtenerPorId(id);

        if (!resultado) {
            return res.status(404).send("Producto no encontrado");
        }

        res.render("agregar-producto", {
            modoEdicion: true,
            producto: resultado.toJSON()
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error al cargar la pantalla de edición");
    }
});

router.post("/admin/vehiculo/actualizar/:tipo/:id", middlewareMulter.single("imagen"), async (req, res) => {
    try {
        const { id } = req.params;
        const { marca, modelo, precio, fechaSalida, activo } = req.body;
        const esActivo = activo === 'true';

        let datosActualizados = { marca, modelo, precio, fechaSalida, activo: esActivo };

        if (req.file) {
            datosActualizados.imagen = req.file.filename;
        }

        await autoService.modificar(id, datosActualizados);
        res.redirect("/admin/dashboard?editado=true");
    } catch (error) {
        console.error("Error al actualizar el producto:", error);
        res.status(500).send("<h1>Error interno al guardar los cambios</h1>");
    }
});

router.post("/admin/vehiculo/crear", middlewareMulter.single("imagen"), async (req, res) => {
    try {
        const { tipo, marca, modelo, precio, fechaSalida, activo } = req.body;
        const imagen = req.file ? req.file.filename : null;
        const esActivo = activo === 'true';

        await autoService.crear({ tipo, marca, modelo, precio, fechaSalida, imagen, activo: esActivo });
        res.redirect("/admin/dashboard?agregado=true");
    } catch (error) {
        console.error("Error al crear el producto desde el panel:", error);
        res.status(500).send("<h1>Error interno al guardar el producto</h1>");
    }
});

export default router;