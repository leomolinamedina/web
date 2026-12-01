import {
    multiplicar,
    PI,
} from "../calculos.js";

function calcularLongitudRadio() {
    let longitudCircunferencia = Number(document.querySelector("#lCircunferencia").value);

    let message = "La longitud de una circunferencia " + longitudCircunferencia + " es: ";

    let resultado = 0;

    resultado = multiplicar(2, multiplicar(longitudCircunferencia ,PI));

    message += resultado;

    document.querySelector("#mates-04").textContent = message;
}



export function iniciar() {
    let formulario = document.querySelector("#formLongitudCircunferencia");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        calcularLongitudRadio();
    });
}