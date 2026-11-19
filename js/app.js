const rojo = document.getElementById("rojo");
const amarillo = document.getElementById("amarillo");
const verde = document.getElementById("verde");

const numRojo = document.getElementById("numRojo");
const numAmarillo = document.getElementById("numAmarillo");
const numVerde = document.getElementById("numVerde");

const boton = document.getElementById("btnLuz");

let tiempo;
let activo = false;

function cambiarLuz() {

    if (!activo) return;

    let luzActual;

    if (rojo.classList.contains("roja")) {

        rojo.className = "luz";
        amarillo.classList.add("amarilla");
        luzActual = numAmarillo;

    } else if (amarillo.classList.contains("amarilla")) {

        amarillo.className = "luz";
        verde.classList.add("verde");
        luzActual = numVerde;

    } else {

        verde.className = "luz";
        rojo.classList.add("roja");
        luzActual = numRojo;
    }

    numRojo.textContent = "";
    numAmarillo.textContent = "";
    numVerde.textContent = "";

    let contador = 3;

    function cuentaRegresiva() {

        if (!activo) return;

        luzActual.textContent = contador;
        contador--;

        if (contador >= 0) {
            tiempo = setTimeout(cuentaRegresiva, 1000);
        } else {
            cambiarLuz();
        }
    }

    cuentaRegresiva();
}

boton.addEventListener("click", () => {

    if (activo) {

        activo = false;
        clearTimeout(tiempo);
        boton.textContent = "Iniciar";

        rojo.className = "luz";
        amarillo.className = "luz";
        verde.className = "luz";

        numRojo.textContent = "";
        numAmarillo.textContent = "";
        numVerde.textContent = "";

    } else {

        activo = true;
        boton.textContent = "Detener";

        rojo.classList.add("roja");

        cambiarLuzInicial();
    }
});

function cambiarLuzInicial() {

    if (!activo) return;

    let contador = 3;

    function cuenta() {

        if (!activo) return;

        numRojo.textContent = contador;
        contador--;

        if (contador >= 0) {
            tiempo = setTimeout(cuenta, 1000);
        } else {
            cambiarLuz();
        }
    }

    cuenta();
}