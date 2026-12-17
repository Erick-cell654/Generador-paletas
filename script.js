const contenedor = document.getElementById("contenedor-paleta");
const generar = document.getElementById("generar");
const toast = document.getElementById("notificacion");

const cantidadColores = 5;
const columnas = [];

function colorAleatorio() {
    const letras = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letras[Math.floor(Math.random() * 16)];
    }
    return color;
}

function crearColumnas() {
    for (let i = 0; i < cantidadColores; i++) {
        const col = document.createElement("div");
        col.className = "columna-color";

        const btnCandado = document.createElement("button");
        btnCandado.className = "btn-candado";
        btnCandado.title = "Bloquear/Desbloquear color";

        const btnHex = document.createElement("button");
        btnHex.className = "codigo-hex";
        btnHex.title = "Clic para copiar";

        const estado = {
            elemento: col,
            btnHex: btnHex,
            btnCandado: btnCandado,
            bloqueado: false
        };

        btnCandado.addEventListener("click", () => {
            estado.bloqueado = !estado.bloqueado;
            btnCandado.classList.toggle("bloqueado", estado.bloqueado);
        });

        btnHex.addEventListener("click", () => {
            navigator.clipboard.writeText(btnHex.textContent);
            mostrarNotificacion(`Copiado: ${btnHex.textContent}`);
        });

        col.appendChild(btnCandado);
        col.appendChild(btnHex);
        contenedor.appendChild(col);
        columnas.push(estado);

    }
}

function generarPaleta() {
    columnas.forEach(col => {
        if (!col.bloqueado) {
            const nuevoColor = colorAleatorio();
            col.elemento.style.backgroundColor = nuevoColor;
            col.btnHex.textContent = nuevoColor;
        }
    });
}

let temporizadorToast;
function mostrarNotificacion(mensaje) {
    toast.textContent = mensaje;
    toast.classList.add("visible");
    clearTimeout(temporizadorToast);
    temporizadorToast = setTimeout(() => {
        toast.classList.remove("visible");
    }, 1800);
}

generar.addEventListener("click", generarPaleta);

document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && document.activeElement.tagName !== "BUTTON") {
        e.preventDefault();
        generarPaleta();
    }
});

crearColumnas();
generarPaleta();