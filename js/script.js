// Datos de departamentos: nombre, descripción, imagen, referencia
const departamentos = {
    "la-guajira": {
        nombre: "La Guajira",
        texto: "Líder nacional en potencial eólico (>18 GW) y solar. Desafíos: acceso desigual a energía, conflictos territoriales y pobreza energética. Grandes proyectos eólicos en desarrollo.<br><span class='ref'>[1][2]</span>",
        imagen: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
        ref: "Fuente: Minenergía, UPME"
    },
    "cesar": {
        nombre: "Cesar",
        texto: "Potencial solar elevado (>5,5 kWh/m²/día). Desafíos: transición del carbón, deforestación y acceso desigual a electricidad.<br><span class='ref'>[1][3]</span>",
        imagen: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
        ref: "Fuente: Minenergía, IDEAM"
    },
    "magdalena": {
        nombre: "Magdalena",
        texto: "Radiación solar alta todo el año. Desafíos: infraestructura eléctrica deteriorada y cortes frecuentes. Oportunidad para sistemas solares rurales.<br><span class='ref'>[1][4]</span>",
        imagen: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=600&q=80",
        ref: "Fuente: SIEL"
    },
    "atlantico": {
        nombre: "Atlántico",
        texto: "Potencial eólico costero y solar. Desafíos: sobrecarga de red en áreas urbanas. Proyectos piloto de energía distribuida.<br><span class='ref'>[2][4]</span>",
        imagen: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
        ref: "Fuente: UPME"
    },
    "bolivar": {
        nombre: "Bolívar",
        texto: "Gran potencial solar y proyectos híbridos. Desafíos: pobreza energética en islas y zonas rurales.<br><span class='ref'>[1][5]</span>",
        imagen: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80",
        ref: "Fuente: PNUD"
    },
    "sucre": {
        nombre: "Sucre",
        texto: "Potencial para sistemas solares comunitarios. Desafíos: limitada inversión en energías limpias.<br><span class='ref'>[1][6]</span>",
        imagen: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=600&q=80",
        ref: "Fuente: BID"
    },
    "cordoba": {
        nombre: "Córdoba",
        texto: "Radiación solar estable y comunidades interesadas en energía limpia. Desafíos: baja conectividad eléctrica rural.<br><span class='ref'>[1][5]</span>",
        imagen: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
        ref: "Fuente: PNUD"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const svgPaths = document.querySelectorAll("svg path");
    const modal = document.getElementById("modal");
    const modalTitle = document.getElementById("modal-title");
    const modalText = document.getElementById("modal-text");
    const modalImg = document.getElementById("modal-img");
    const modalRef = document.getElementById("modal-ref");
    const modalClose = document.querySelector(".modal-close");

    // Función para abrir el modal con la info del departamento
    function abrirModal(deptId) {
        const dept = departamentos[deptId];
        if (dept) {
            modalTitle.textContent = dept.nombre;
            modalText.innerHTML = dept.texto;
            modalImg.src = dept.imagen;
            modalImg.alt = "Imagen de " + dept.nombre;
            modalRef.textContent = dept.ref;
            modal.removeAttribute("hidden");
            document.body.style.overflow = "hidden";
        }
    }

    // Función para cerrar el modal
    function cerrarModal() {
        modal.setAttribute("hidden", "");
        document.body.style.overflow = "";
        // Quitar selección visual del mapa
        svgPaths.forEach(p => p.classList.remove("selected"));
    }

    // Eventos para cada departamento del mapa
    svgPaths.forEach(path => {
        path.addEventListener("click", () => {
            svgPaths.forEach(p => p.classList.remove("selected"));
            path.classList.add("selected");
            abrirModal(path.id);
        });
        // Accesibilidad: abrir modal con Enter/Espacio
        path.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                svgPaths.forEach(p => p.classList.remove("selected"));
                path.classList.add("selected");
                abrirModal(path.id);
            }
        });
    });

    // Cerrar modal al hacer clic en la X o fuera del contenido
    modalClose.addEventListener("click", cerrarModal);
    modal.addEventListener("click", e => {
        if (e.target === modal) cerrarModal();
    });
    // Cerrar modal con Escape
    document.addEventListener("keydown", e => {
        if (!modal.hasAttribute("hidden") && e.key === "Escape") cerrarModal();
    });

    // Animación de aparición de tarjetas
    document.querySelectorAll('.animate-up').forEach((el, i) => {
        el.style.animationDelay = (i * 0.15) + "s";
    });
});
