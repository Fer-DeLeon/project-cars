export const cambiarTema = () => {
    const btnTema = document.getElementById("btn-tema");
    const temaGuardado = localStorage.getItem("temaProjectCars");

    if (temaGuardado === "oscuro") {
        document.body.classList.add("tema-oscuro");
        if (btnTema) btnTema.innerHTML = '<i class="bi bi-brightness-high"></i>';
    } else {
        if (btnTema) btnTema.innerHTML = '<i class="bi bi-moon"></i>';
    }

    if (btnTema) {
        btnTema.addEventListener("click", () => {
            document.body.classList.toggle("tema-oscuro");

            if (document.body.classList.contains("tema-oscuro")) {
                localStorage.setItem("temaProjectCars", "oscuro");
                btnTema.innerHTML = '<i class="bi bi-brightness-high"></i>';
            } else {
                localStorage.setItem("temaProjectCars", "claro");
                btnTema.innerHTML = '<i class="bi bi-moon"></i>';
            }
        });
    }
};