const cliente = localStorage.getItem("clienteProjectCars");
const carrito = JSON.parse(localStorage.getItem("carritoProjectCars"));

if (!cliente || !carrito || carrito.length === 0) {
    window.location.href = "../index.html";
} else {
    const ticket = new Ticket(cliente, carrito);

    const contenedorTicket = document.getElementById("contenedor-ticket");
    contenedorTicket.appendChild(ticket.createHtmlElement());

    const contenedorAcciones = document.getElementById("contenedor-acciones");
    contenedorAcciones.appendChild(ticket.createBotonesElement());

    ticket.registrarVentaAutomatica();
}