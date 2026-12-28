/**
 * @class
 */
class Producto {
    /**
     * @param {number} id
     * @param {string} nombre
     * @param {string} descripcion
     * @param {number} precio
     * @param {string} imagen
     * @param {string} categoria
     * @param {boolean} activo
     */
    constructor(id, nombre, descripcion, precio, imagen, categoria, activo) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.imagen = imagen;
        this.categoria = categoria;
        this.activo = activo;
    }

    static obtenerCarrito() {
        return JSON.parse(localStorage.getItem("carritoGuardado")) || [];
    }

    static guardarCarrito(carrito) {
        localStorage.setItem("carritoGuardado", JSON.stringify(carrito));
    }

    static actualizarContadorCarrito() {
        const carrito = Producto.obtenerCarrito();
        const contador = document.querySelector("#contador-carrito");
        
        if (contador) {
            
            const totalProductos = carrito.reduce((acumulador, item) => acumulador + item.cantidad, 0);
            
            if (totalProductos > 0) {
                contador.textContent = totalProductos;
                contador.classList.remove("d-none");
            } else {
                contador.classList.add("d-none"); 
            }
        }
    }

    static sumarProducto(producto) {
        const carrito = Producto.obtenerCarrito();
        const item = carrito.find(p => p.id === producto.id && p.categoria === producto.categoria);

        let nuevaCantidad = 1;

        if (item) {
            item.cantidad += 1;
            nuevaCantidad = item.cantidad;
        } else {
            carrito.push({ ...producto, cantidad: 1 });
        }

        Producto.guardarCarrito(carrito);
        Producto.actualizarContadorCarrito();
        return nuevaCantidad;
    }

    static restarProducto(producto) {
        const carrito = Producto.obtenerCarrito();
        const item = carrito.find(p => p.id === producto.id && p.categoria === producto.categoria);

        if (!item) return 0;

        let nuevaCantidad = 0;

        if (item.cantidad > 1) {
            item.cantidad -= 1;
            nuevaCantidad = item.cantidad;
        } else {
            carrito.splice(carrito.indexOf(item), 1);
        }

        Producto.guardarCarrito(carrito);
        Producto.actualizarContadorCarrito();
        return nuevaCantidad;
    }

    /**
     * @returns {HTMLDivElement}
     */
    createHtmlElement() {
        const esPaginaCarrito = window.location.pathname.includes("carrito.html");
        const carrito = Producto.obtenerCarrito();
        const itemEnCarrito = carrito.find(p => p.id === this.id && p.categoria === this.categoria);
        const cantidadActual = itemEnCarrito ? itemEnCarrito.cantidad : 0;

        const div = document.createElement("div");
        div.className = "card h-100 shadow-sm mi-tarjeta";

        const imagen = document.createElement("img");
        imagen.className = "card-img-top";
        imagen.src = this.imagen
            ? `http://localhost:3000/imagenes/vehiculos/${this.imagen}`
            : "https://placehold.co/280x200?text=Sin+imagen";
        imagen.addEventListener("click", () => window.open(imagen.src, "_blank"));

        const targeta = document.createElement("div");
        targeta.className = "card-body d-flex flex-column";

        const titulo = document.createElement("h5");
        titulo.className = "card-title fw-bold text-truncate";
        titulo.textContent = this.nombre;

        const categoria = document.createElement("span");
        categoria.className = "categoria badge mb-2 align-self-start";
        categoria.textContent = this.categoria;

        const descripcion = document.createElement("p");
        descripcion.className = "card-text text-muted flex-grow-1";
        descripcion.textContent = this.descripcion;

        const precio = document.createElement("h4");
        precio.className = "mb-3 fw-bold";
        precio.textContent = `$${this.precio.toLocaleString('es-AR')}`;

        targeta.append(titulo, categoria, descripcion, precio);

        const contenedorCantidad = document.createElement("div");
        contenedorCantidad.className = "d-flex align-items-center justify-content-center gap-2 mb-2";

        const btnRestar = document.createElement("button");
        btnRestar.type = "button";
        btnRestar.className = "btn-cantidad";
        btnRestar.textContent = "-";

        const cantidad = document.createElement("span");
        cantidad.className = "fw-bold fs-5";

        const btnSumar = document.createElement("button");
        btnSumar.type = "button";
        btnSumar.className = "btn-cantidad";
        btnSumar.textContent = "+";

        contenedorCantidad.append(btnRestar, cantidad, btnSumar);
        
        const btnAgregar = document.createElement("button");
        btnAgregar.type = "button";
        btnAgregar.className = "btn mt-auto fw-bold w-100";
        btnAgregar.id = "btn-agregar";
        btnAgregar.textContent = "Agregar al carrito";

        const actualizarVistaBotones = (nuevaCantidad) => {
            cantidad.textContent = nuevaCantidad;

            if (nuevaCantidad === 0) {
                btnAgregar.classList.remove("d-none");
                contenedorCantidad.classList.add("d-none");
            } else {
                btnAgregar.classList.add("d-none");
                contenedorCantidad.classList.remove("d-none");
            }
        };

        btnAgregar.addEventListener("click", (e) => {
            e.preventDefault();
            const nuevaC = Producto.sumarProducto(this);
            actualizarVistaBotones(nuevaC);
        });

        btnSumar.addEventListener("click", (e) => {
            e.preventDefault();
            const nuevaCantidad = Producto.sumarProducto(this);
            actualizarVistaBotones(nuevaCantidad);
        });

        btnRestar.addEventListener("click", (e) => {
            e.preventDefault();
            const nuevaCantidad = Producto.restarProducto(this);
            actualizarVistaBotones(nuevaCantidad);
        });

        targeta.append(contenedorCantidad, btnAgregar);

        actualizarVistaBotones(cantidadActual);

        if (esPaginaCarrito) {
            btnAgregar.style.display = "none";
            contenedorCantidad.style.display = "none";

            const btnBorrar = document.createElement("button");
            btnBorrar.type = "button";
            btnBorrar.className = "btn mt-auto fw-bold";
            btnBorrar.id = "btn-borrar";
            btnBorrar.innerHTML = `<i class="bi bi-trash"></i>`;
            btnBorrar.addEventListener("click", (e) => {
                e.preventDefault();
                const nuevaC = Producto.restarProducto(this);
                actualizarVistaBotones(nuevaC);
            });
            targeta.appendChild(btnBorrar);
        }

        document.addEventListener("DOMContentLoaded", () => {
            Producto.actualizarContadorCarrito();
        });

        div.append(imagen, targeta);
        return div;
    }

}