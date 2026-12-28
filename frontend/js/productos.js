import { cambiarTema } from "./tema.js";

const productos = document.querySelector("#productos");
const btnTraerTodos = document.querySelector("#btn-traer-todos");
const btnAutos = document.querySelector("#btn-autos");
const btnMotos = document.querySelector("#btn-motos");
const btnSiguiente = document.querySelector("#btn-siguiente");
const btnAnterior = document.querySelector("#btn-anterior");
const inputBuscador = document.querySelector("#buscador");
const contenedorNumeros = document.querySelector("#contenedor-numeros");

let paginaActual = 1;
let totalPaginas = 1;
let filtroActual = "todos";
let busquedaActual = "";

function renderizarProductos(repuestos) {
    productos.replaceChildren();

    if (repuestos.length === 0) {
        productos.innerHTML = "<p class='text-muted fs-5'>No se encontraron productos.</p>";
        return;
    }

    repuestos.forEach(prod => {
        const nuevaTarjeta = prod.createHtmlElement();
        productos.appendChild(nuevaTarjeta);
    });
}

function renderizarNumerosPaginacion() {
    if (!contenedorNumeros) return;
    contenedorNumeros.innerHTML = "";

    for (let i = 1; i <= totalPaginas; i++) {
        const btnNumero = document.createElement("button");
        btnNumero.className = "btn-p btn border-0";
        btnNumero.textContent = i;

        if (i === paginaActual) {
            btnNumero.style.backgroundColor = "#f35b04";
            btnNumero.style.color = "white";
            btnNumero.style.boxShadow = "0 4px 10px rgba(255, 107, 53, 0.3)";
            btnNumero.style.fontWeight = "bold";
        }

        btnNumero.addEventListener("click", () => {
            paginaActual = i;
            traerProductos();
        });

        contenedorNumeros.appendChild(btnNumero);
    }
}

async function traerProductos() {
    productos.innerHTML = "<p>Cargando catálogo...</p>";

    try {
        const limitePeticion = 6;
        
        const url = `http://localhost:3000/api/vehiculos?page=${paginaActual}&limit=${limitePeticion}&tipo=${filtroActual}`;
        
        const respuesta = await fetch(url);
        if (!respuesta.ok) throw new Error("Error al comunicarse con el servidor");
        
        const data = await respuesta.json();
        
        totalPaginas = data.totalPaginas || 1;

        let listaVehiculos = data.vehiculos.map(v => new Producto(
            v.id,
            `${v.marca} ${v.modelo}`,
            v.fechaSalida ? `Año: ${new Date(v.fechaSalida).getFullYear()}` : "Sin fecha",
            v.precio,
            v.imagen,
            v.tipo, 
            v.activo
        ));

        if (busquedaActual) {
            listaVehiculos = listaVehiculos.filter(p =>
                p.nombre.toLowerCase().includes(busquedaActual.toLowerCase())
            );
        }

        const vehiculosActivos = listaVehiculos.filter(p => p.estado === true || p.estado === 'true' || p.activo === true);

        btnAnterior.disabled = paginaActual === 1;
        btnSiguiente.disabled = paginaActual >= totalPaginas;

        renderizarNumerosPaginacion();
        renderizarProductos(vehiculosActivos);

    } catch (error) {
        console.error("Error:", error);
        productos.innerHTML = `<p class="text-danger fw-bold">Error de conexión: ${error.message}</p>`;
    }
}

function marcarBotonActivo(botonSeleccionado) {
    btnAutos.classList.remove("activo");
    btnMotos.classList.remove("activo");
    btnTraerTodos.classList.remove("activo");

    if (botonSeleccionado) {
        botonSeleccionado.classList.add("activo");
    }
}

function aplicarFiltro(filtro, boton) {
    filtroActual = filtro;
    paginaActual = 1;
    busquedaActual = "";
    inputBuscador.value = "";
    marcarBotonActivo(boton);
    traerProductos();
}

function paginaSiguiente() {
    if (paginaActual < totalPaginas) {
        paginaActual++;
        traerProductos();
    }
}

function paginaAnterior() {
    if (paginaActual > 1) {
        paginaActual--;
        traerProductos();
    }
}

inputBuscador.addEventListener("input", (e) => {
    busquedaActual = e.target.value.toLowerCase();
    paginaActual = 1;
    traerProductos();
});

btnTraerTodos.addEventListener("click", () => aplicarFiltro("todos", btnTraerTodos));
btnAutos.addEventListener("click", () => aplicarFiltro("autos", btnAutos));
btnMotos.addEventListener("click", () => aplicarFiltro("motos", btnMotos));
btnSiguiente.addEventListener("click", paginaSiguiente);
btnAnterior.addEventListener("click", paginaAnterior);

document.addEventListener("DOMContentLoaded", () => {
    cambiarTema();

    const parametros = new URLSearchParams(window.location.search);
    const categoriaURL = parametros.get("categoria");

    if (categoriaURL === "autos") {
        filtroActual = "autos";
        marcarBotonActivo(btnAutos);
    } else if (categoriaURL === "motos") {
        filtroActual = "motos";
        marcarBotonActivo(btnMotos);
    } else {
        filtroActual = "todos";
        marcarBotonActivo(btnTraerTodos);
    }

    traerProductos();
});