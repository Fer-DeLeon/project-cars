export const finalizarCompra = () => {
    const btnComprar = document.querySelector("#btn-confirmar-si");

    if (!btnComprar) return;

    btnComprar.addEventListener("click", () => {
        const productosEnCarrito = JSON.parse(localStorage.getItem("carritoGuardado")) || [];

        if (productosEnCarrito.length === 0) {
            return;
        }

        localStorage.setItem("carritoProjectCars", JSON.stringify(productosEnCarrito));
        localStorage.removeItem("carritoGuardado");

        window.location.href = "ticket.html"; 
    });
}