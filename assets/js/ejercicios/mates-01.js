import {
    multiplicar,
    potencia,
    raizCuadrada,
    PI,
    sumar,
    restar,
    dividir
} from "./comun/calculos.js";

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

pedirRadioCirculo();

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

pedirCatetos();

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

pedirvariables();

function calcularLongitudRadio() {
    let longitudCircunferencia = Number(document.querySelector("#lCircunferencia").value);

    let message = "La longitud de una circunferencia " + longitudCircunferencia + " es: ";

    let resultado = 0;

    resultado = multiplicar(2, multiplicar(longitudCircunferencia ,PI));

    message += resultado;

    document.querySelector("#mates-04").textContent = message;
}

function pedirRadioCircunferencia() {
    let formulario = document.querySelector("#formLongitudCircunferencia");

    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        calcularLongitudRadio();
    });
}

pedirRadioCircunferencia();