import { cambiarTema } from "./tema.js";
import { finalizarCompra } from "./btnComprar.js";

const contenedorGuardados = document.querySelector("#contenedor-items");
const btnNombre = document.querySelector("#btn-ord-nombre");
const total = document.querySelector("#total-precio");

function mostrarGuardados() {
    const productosEnCarrito = JSON.parse(localStorage.getItem("carritoGuardado")) || [];
    contenedorGuardados.replaceChildren();

    if (productosEnCarrito.length === 0) {
        contenedorGuardados.innerHTML = `<p class="text-center text-muted fs-5 w-100my-5">Tu carrito está vacío.</p>`;
        total.textContent = "0";
        return;
    }

    let precioTotal = 0;
    
    productosEnCarrito.forEach(elemento => {
        const subtotalProducto = elemento.precio * elemento.cantidad;

        let urlImagen = elemento.imagen;
        
        if (!urlImagen.startsWith('http')) {
            const nombreArchivo = urlImagen.startsWith('/') ? urlImagen.slice(1) : urlImagen;
            urlImagen = `http://localhost:3000/imagenes/vehiculos/${nombreArchivo}`;
        }

        const tarjeta = document.createElement('div');
        tarjeta.className = "card mb-3 shadow-sm w-100"; 
        tarjeta.style.backgroundColor = "var(--fondo-cajas)"; 
        tarjeta.style.color = "var(--texto-principal)";
        
        tarjeta.innerHTML = `
            <div class="row g-0 align-items-center">
                
                <div class="col-12 col-md-2 text-center p-3">
                    <img src="${urlImagen}" class="img-fluid rounded" alt="${elemento.nombre}" style="max-height: 80px; object-fit: contain;">
                </div>
                
                <div class="col-12 col-md-5 p-3">
                    <h5 class="card-title fw-bold mb-1">${elemento.nombre}</h5>
                    <p class="card-text text-muted small mb-0">Precio unitario: $${elemento.precio.toLocaleString('es-AR')}</p>
                </div>
                
                <div class="col-12 col-md-5 d-flex justify-content-around align-items-center p-3 border-start border-secondary">
                    
                        <div class="d-flex flex-column align-items-center">
                        <span class="text-muted" style="font-size: 0.75rem;">Subtotal</span>
                        <h5 class="fw-bold m-0">$${subtotalProducto.toLocaleString('es-AR')}</h5> </div>
                    
                    <div class="d-flex align-items-center gap-2">
                        <button class="btn btn-sm btn-menos fw-bold rounded-circle" data-id="${elemento.id}" style="background-color: var(--boton-color-naranja); color: var(--texto-principal); border: none; width: 32px; height: 32px; padding: 0;">-</button>
                        <span class="fw-bold fs-5 px-1">${elemento.cantidad}</span>
                        <button class="btn btn-sm btn-mas fw-bold rounded-circle" data-id="${elemento.id}" style="background-color: var(--boton-color-naranja); color: var(--texto-principal); border: none; width: 32px; height: 32px; padding: 0;">+</button>
                    </div>
                    
                    <button class="btn btn-danger btn-sm btn-borrar" data-id="${elemento.id}">
                        <i class="bi bi-trash"></i>
                    </button>
                    
                </div>
            </div>
        `;

        contenedorGuardados.appendChild(tarjeta);

        precioTotal += subtotalProducto;
    });

    total.textContent = precioTotal.toLocaleString('es-AR');
}

contenedorGuardados.addEventListener("click", (evento) => {
    const destino = evento.target;
    
    const botonBorrar = destino.closest(".btn-borrar");
    const botonMenos = destino.closest(".btn-menos");
    const botonMas = destino.closest(".btn-mas");

    if (!botonBorrar && !botonMenos && !botonMas) return;

    let productosEnCarrito = JSON.parse(localStorage.getItem("carritoGuardado")) || [];
    
    const idProducto = botonBorrar?.dataset.id || botonMenos?.dataset.id || botonMas?.dataset.id;

    if (botonBorrar) {
        productosEnCarrito = productosEnCarrito.filter(p => String(p.id) !== String(idProducto));
    } 
    
    else if (botonMenos) {
        const producto = productosEnCarrito.find(p => String(p.id) === String(idProducto));
        if (producto) {
            producto.cantidad--;
            
            if (producto.cantidad <= 0) {
                productosEnCarrito = productosEnCarrito.filter(p => String(p.id) !== String(idProducto));
            }
        }
    } 
    
    else if (botonMas) {
        const producto = productosEnCarrito.find(p => String(p.id) === String(idProducto));
        if (producto) {
            producto.cantidad++;
        }
    }

    localStorage.setItem("carritoGuardado", JSON.stringify(productosEnCarrito));
    mostrarGuardados();
});

finalizarCompra();
cambiarTema();
mostrarGuardados();