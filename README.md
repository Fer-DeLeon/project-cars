# 🚗 Project Cars

Autoservicio para una concesionaria de autos y motos. El cliente recorre el catálogo, arma su carrito y finaliza la compra con un ticket en PDF. El administrador gestiona los vehículos desde un panel y descarga el reporte de ventas en Excel. Tiene una **API REST en Node.js con Express** y una **base de datos relacional MySQL** manejada con Sequelize.

Trabajo integrador de la materia Programación III, Tecnicatura Universitaria en Programación (UTN, Facultad Regional Avellaneda, 2026).

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)
![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?logo=sequelize&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

---

## Capturas

| Catálogo | Carrito |
| --- | --- |
| ![Catálogo](docs/capturas/catalogo.png) | ![Carrito](docs/capturas/carrito.png) |

| Ticket en PDF | Panel de administración |
| --- | --- |
| ![Ticket](docs/capturas/ticket.png) | ![Panel de administración](docs/capturas/panel-admin.png) |

---

## Funcionalidades

**Cliente (autoservicio)**
- Elección de categoría (autos o motos) y catálogo con paginación.
- Carrito de compras guardado en el navegador.
- Finalización de la compra, registrada en la base de datos, con ticket descargable en PDF.
- Modo claro y oscuro.

**Administrador**
- Inicio de sesión con contraseñas encriptadas con bcrypt.
- Panel con los vehículos, filtros por tipo y paginación.
- Alta y edición de vehículos con carga de imagen.
- Activación y desactivación de vehículos (borrado lógico).
- Descarga del reporte de ventas en Excel.

---

## Tecnologías

| Capa | Tecnologías |
| --- | --- |
| **Backend** | Node.js, Express 5, Sequelize (ORM), Zod (validación), Multer (imágenes), bcrypt, ExcelJS |
| **Base de datos** | MySQL |
| **Frontend del cliente** | HTML, CSS, JavaScript (Fetch API), html2pdf.js |
| **Panel de administración** | Vistas EJS renderizadas en el servidor |

---

## Arquitectura

```
Frontend del cliente (HTML + JS)  ──fetch──►  API REST (Express)  ──Sequelize──►  MySQL
Panel de administración (EJS)     ─────────►        │
                                                     └──► Multer: imágenes de los vehículos
```

- **Módulos por dominio:** `usuarios`, `vehiculos` y `ventas`, cada uno con su modelo, servicio, controlador, rutas y middlewares.
- **Modelo relacional:** una venta tiene varios vehículos a través del modelo intermedio `VentaVehiculo` (relación N:M), y cada venta pertenece a un usuario.
- **Validación con Zod** en middlewares, antes de llegar al controlador.

### Endpoints principales

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/vehiculos?page=&limit=&tipo=` | Catálogo paginado |
| GET, PUT, DELETE | `/api/vehiculos/:id` | Consulta, edición y baja de un vehículo |
| POST | `/api/vehiculos` | Alta de un vehículo con imagen |
| GET, POST | `/ventas` | Listado y registro de ventas |
| GET | `/ventas/descargar-excel` | Reporte de ventas en Excel |
| POST | `/api/usuarios` | Alta de usuarios |

---

## Cómo correrlo localmente

Requisitos: Node.js 20 o superior y MySQL.

```bash
git clone https://github.com/Fer-DeLeon/project-cars.git
cd project-cars
npm install
cp .env.example .env    # completá el usuario y la contraseña de tu MySQL
npm run seed            # carga los vehículos de ejemplo
npm run dev             # http://localhost:3000
```

Creá primero la base de datos vacía en MySQL (`CREATE DATABASE project_cars;`). Las tablas se generan solas al iniciar.

---

## Mejoras pendientes

- **Proteger el panel de administración con sesiones.** Hoy el inicio de sesión valida la contraseña, pero las rutas del panel y las de alta, edición y baja de la API no verifican que haya una sesión iniciada.
- Mover la dirección de la API a una configuración (hoy está fija en `localhost:3000` en el frontend).
- Pasar las rutas del panel de `main.js` a su propio módulo.

---

## Equipo

| Integrante |
| --- |
| **Fernando De León** |
| **Patricio Capparelli** |

Este repositorio es una copia para portfolio. El desarrollo original se hizo en un repositorio privado del equipo.

---

## Autor del repositorio

**Fernando De León** — Técnico Universitario en Programación (UTN, Facultad Regional Avellaneda)
[LinkedIn](https://www.linkedin.com/in/fernando-nicolas-de-leon) · [GitHub](https://github.com/Fer-DeLeon)
