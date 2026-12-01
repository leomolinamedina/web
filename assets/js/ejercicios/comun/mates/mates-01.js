import {
    multiplicar,
    potencia,
    PI
} from "../calculos.js";

function calcularAreaCirculo() {
    let radio = Number(document.querySelector("#radio").value);

    let message = "El área de un círculo de radio " + radio + " es: ";

    let resultado = 0;

    resultado = potencia(radio, 2);

    resultado = multiplicar(PI, resultado);

    message += resultado;

    document.querySelector("#mates-01").textContent = message;
}

function pedirRadioCirculo() {
    let formulario = document.querySelector("#formCirculo");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        calcularAreaCirculo();
    });
}

export function iniciar() {
    pedirRadioCirculo();
}