import {
    multiplicar,
    potencia,
    raizCuadrada,
    sumar,
    restar,
    dividir
} from "../calculos.js";

function calcularEcuacionSegundoGrado() {
    let variable1 = Number(document.querySelector("#variable-1").value);
    let variable2 = Number(document.querySelector("#variable-2").value);
    let variable3 = Number(document.querySelector("#variable-3").value);

    let aa = multiplicar(4, variable1);
    let aaa = multiplicar(aa, variable3);
    let bb = potencia(variable2, 2);
    let ab = restar(bb, aaa);
    let aabb = raizCuadrada(ab);
    let aaabbb = sumar(-variable2, aabb);
    let cc = multiplicar(2, variable1);

    let message = "El resultado de la ecuacion con las variables " + variable1 + " , " + variable2 + " y " + variable3 + " es: ";

    let resultado = 0;
    
    resultado = dividir(aaabbb, cc);

    message += resultado;

    document.querySelector("#mates-03").textContent = message;
}

function pedirvariables() {
    let formulario = document.querySelector("#formEcuacionSegundoGrado");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        calcularEcuacionSegundoGrado();
    });
}

export function iniciar() {
    pedirvariables();
}