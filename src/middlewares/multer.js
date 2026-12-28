import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const middlewareMulter = multer({
    limits: {
        fileSize: 1024 * 1024 * 8,
    },
    fileFilter: (req, file, callback) => {
        const tiposPermitidos = ["png", "jpg", "jpeg"];
        const tipo = file.mimetype.split("/")[1];
        const esImagenPermitida = tiposPermitidos.includes(tipo);

        if (esImagenPermitida) {
            callback(null, true);
        } else {
            callback(new Error("El archivo no es una imagen permitida"), false);
        }
    },
    storage: multer.diskStorage({
        destination: (req, file, callback) => {
            callback(null, path.join(__dirname, `../imagenes/vehiculos/`));
        },
        filename: (req, file, callback) => {
            callback(null, `IMG-${Date.now()}.${file.mimetype.split("/")[1]}`);
        },
    }),
});

export default middlewareMulter;