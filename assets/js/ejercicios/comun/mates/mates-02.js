import {
    potencia,
    raizCuadrada,
} from "../calculos.js";

function calcularTeoremaPitagoras() {
    let cateto1 = Number(document.querySelector("#cateto-1").value);
    let cateto2 = Number(document.querySelector("#cateto-2").value);

    let message = "La hipotenusa de un triángulo con catetos " + cateto1 + " y " + cateto2 + " es: ";

    let resultado = 0;

    resultado = raizCuadrada(potencia(cateto1, 2) + potencia(cateto2, 2));

    message += resultado;

    document.querySelector("#mates-02").textContent = message;
}

function pedirCatetos() {
    let formulario = document.querySelector("#formHipotenusa");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        calcularTeoremaPitagoras();
    });
}

export function iniciar() {
    pedirCatetos();
}