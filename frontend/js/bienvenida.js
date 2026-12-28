import { cambiarTema } from "./tema.js";

cambiarTema();

const formulario = document.getElementById("form-bienvenida");
const btnAdmin = document.querySelector("#btn-modo-admin");

if (formulario) {
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        localStorage.removeItem("carritoGuardado");
        const inputNombre = document.getElementById("nombre-cliente");
        if (!inputNombre) return;

        formulario.classList.add('was-validated');

        if (!formulario.checkValidity()) {
            return; 
        }

        const valorInput = inputNombre.value.trim();
        const palabrasArray = valorInput.toLowerCase().split(" ");
        const palabrasFormateadas = palabrasArray.map(palabra => {
            return palabra.charAt(0).toUpperCase() + palabra.slice(1);
        });
        const nombreLimpio = palabrasFormateadas.join(" ");

        localStorage.setItem("clienteProjectCars", nombreLimpio);
        window.location.href = "pages/seleccion.html";
    });
}
    if (btnAdmin) {
    btnAdmin.addEventListener("click", () => {
        window.location.href = "http://localhost:3000/admin/login"; 
    });

}