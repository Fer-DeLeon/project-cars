class Ticket {
    constructor(cliente, productos) {
        this.cliente = cliente;
        this.productos = productos;
        this.fecha = new Date().toLocaleDateString('es-AR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    calcularTotal() {
        let total = 0;
        this.productos.forEach(item => {
            total += item.precio * item.cantidad;
        });
        return total;
    }

    createHtmlElement() {
        const ticket = document.createElement("div");
        ticket.classList.add("ticket-imprimible");

        const header = document.createElement("div");
        header.classList.add("ticket-header");

        const empresa = document.createElement("h3");
        empresa.textContent = "ProjectCars";

        const subtitulo = document.createElement("p");
        subtitulo.textContent = "Autoservicio de Repuestos";

        header.append(empresa, subtitulo);

        const info = document.createElement("div");
        info.classList.add("ticket-info");

        const fecha = document.createElement("p");
        fecha.textContent = `Fecha: ${this.fecha}`;

        const cliente = document.createElement("p");
        cliente.textContent = `Cliente: ${this.cliente}`;

        info.append(fecha, cliente);

        const items = document.createElement("div");
        items.classList.add("ticket-items");

        this.productos.forEach(item => {
            const subtotal = item.precio * item.cantidad;

            const producto = document.createElement("div");
            producto.classList.add("ticket-item");

            const nombre = document.createElement("span");
            nombre.textContent = `${item.cantidad}x ${item.nombre}`;
            nombre.classList.add("col-nombre");

            const unitario = document.createElement("span");
            unitario.textContent = `$${item.precio.toLocaleString('es-Ar')} c/u`
            unitario.classList.add("col-unitario");

            const precioTotal = document.createElement("span");
            precioTotal.textContent = `$${subtotal.toLocaleString('es-AR')}`;
            precioTotal.classList.add("col-total");

            producto.append(nombre, unitario, precioTotal);
            items.appendChild(producto);
        });

        const total = document.createElement("div");
        total.classList.add("ticket-total");
        total.textContent = `TOTAL: $${this.calcularTotal().toLocaleString('es-AR')}`;

        const footer = document.createElement("p");
        footer.classList.add("ticket-footer");
        footer.textContent = "¡Gracias por tu compra!";

        ticket.append(header, info, items, total, footer);

        return ticket;
    }

async registrarVentaAutomatica() {
        try {
            const bodyVenta = {
                total: this.calcularTotal(),
                nombreCliente: this.cliente, 
                usuarioId: 1, 
                vehiculos: this.productos.map(p => ({
                    id: p.id,
                    cantidad: p.cantidad,
                    precio: p.precio,
                    tipo: p.categoria || p.tipo
                }))
            };

            const respuesta = await fetch("http://localhost:3000/ventas", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bodyVenta)
            });

            if (!respuesta.ok) {
                console.error("El servidor rechazó la venta automática.");
            }

        } catch (error) {
            console.error("Error de conexión al registrar la venta:", error);
        }
    }

    createBotonesElement() {
        const acciones = document.createElement("div");
        acciones.style.display = "flex";
        acciones.style.gap = "15px";

        const opcionesPdf = {
            margin: 10,
            filename: 'Ticket_ProjectCars.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        const btnPdf = document.createElement("button");
        btnPdf.classList.add("btn-pdf");
        btnPdf.textContent = "Descargar PDF";
        btnPdf.addEventListener("click", () => {
            const elementoParaConvertir = document.querySelector('.ticket-imprimible');
            html2pdf().set(opcionesPdf).from(elementoParaConvertir).save();
        });

        const btnInicio = document.createElement("button");
        btnInicio.classList.add("btn-inicio");
        btnInicio.textContent = "Salir";
        btnInicio.addEventListener("click", () => {
            localStorage.removeItem("clienteProjectCars");
            localStorage.removeItem("carritoProjectCars");
            window.location.href = "../index.html";
        });

        acciones.append(btnPdf, btnInicio);
        return acciones;
    }
};
