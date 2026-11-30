
"use strict";

// ===================================
// 1. CLASE MARIO
// ===================================

class Mario {

    constructor(nombre = "Mario", sprite = "../assets/css/images/marioBros/super-mario-bross.webp") {

        this.nombre = nombre;
        this.sprite = sprite;
        this.x = 20;
        this.scale = 1;
        this.rotation = 0;
        this.muriendo = false;

        this.escenario = document.querySelector("#escenario");

        // Crear elemento HTML
        this.elemento = document.createElement("figure");

        this.elemento.className = "mario";

        this.elemento.innerHTML = `
            <img
                src="${sprite}"
                alt="${this.nombre}"
                draggable="false"
            >
            <figcaption>${this.nombre}</figcaption>
        `;

        // Insertar Mario en el escenario
        this.escenario.appendChild(this.elemento);

        // Actualizar posición
        this.actualizar();
    }

    // ===================================
    // ACTUALIZAR
    // ===================================

    actualizar() {

        this.elemento.style.left = this.x + "px";

        this.elemento.style.transform = `
            scale(${this.scale})
            rotate(${this.rotation}deg)
        `;
    }

    // ===================================
    // AVANZAR
    // ===================================

    avanzar(velocidad = 500) {

        // Evitar movimientos durante la muerte
        if (this.muriendo || juegoTerminado) return;

        const maxX = Math.max(
            0,
            this.escenario.clientWidth - this.elemento.offsetWidth
        );

        // Calcular nueva posición
        this.x = Math.min(this.x + 100, maxX);

        this.elemento.style.transition = `left ${velocidad}ms ease`;

        this.actualizar();

        // Comprobar si ha llegado al final
        if (this.x >= maxX) {

            this.muriendo = true;

            setTimeout(() => {
                this.morir();
            }, velocidad);

            return;
        }

        this.mostrarMensaje(`${this.nombre} avanza.`);
    }

    // ===================================
    // RETROCEDER
    // ===================================

    retroceder(velocidad = 500) {

        this.x = Math.max(this.x - 100, 0);

        this.elemento.style.transition = `left ${velocidad}ms ease`;

        this.actualizar();

        this.mostrarMensaje(`${this.nombre} retrocede.`);
    }

    // ===================================
    // SALTAR
    // ===================================

    saltar() {

        this.elemento.classList.remove("saltando");

        // Reiniciar animación
        void this.elemento.offsetWidth;

        this.elemento.classList.add("saltando");

        setTimeout(() => {
            this.elemento.classList.remove("saltando");
        }, 700);

        this.mostrarMensaje(`${this.nombre} salta.`);
    }

    // ===================================
    // DUPLICAR
    // ===================================

    duplicar() {

        const nuevoMario = new Mario(this.nombre + " clon", this.sprite);

        nuevoMario.x = this.x + 100;
        nuevoMario.scale = this.scale;
        nuevoMario.rotation = this.rotation;

        nuevoMario.actualizar();

        // Registrar el nuevo objeto
        marios.push(nuevoMario);

        // Convertirlo en personaje activo
        marioActivo = nuevoMario;

        this.mostrarMensaje(`${this.nombre} se ha duplicado.`);

        return nuevoMario;
    }

    // ===================================
    // AUMENTAR
    // ===================================

    aumentar() {

        this.scale += 0.2;

        this.actualizar();

        this.mostrarMensaje(`${this.nombre} aumenta de tamaño.`);
    }

    // ===================================
    // ENCOGER
    // ===================================

    encoger() {

        this.scale = Math.max(0.4, this.scale - 0.2);

        this.actualizar();

        this.mostrarMensaje(`${this.nombre} se encoge.`);
    }

    // ===================================
    // ROTAR
    // ===================================

    rotar(grados = 45) {

        this.rotation += grados;

        this.actualizar();

        this.mostrarMensaje(`${this.nombre} rota ${grados} grados.`);
    }

    // ===================================
    // REINICIAR
    // ===================================

    reiniciar() {

        this.x = 20;
        this.scale = 1;
        this.rotation = 0;

        this.actualizar();

        this.mostrarMensaje(`${this.nombre} vuelve a su posición inicial.`);
    }

    // ===================================
    // MOSTRAR MENSAJES
    // ===================================

    mostrarMensaje(texto) {

        document.querySelector("#info").textContent = texto;
    }

    // ===================================
    // MORIR
    // ===================================

    morir() {

        // Evitar descontar vidas después del GAME OVER
        if (juegoTerminado) {

            this.elemento.remove();

            const indice = marios.indexOf(this);

            if (indice !== -1) {
                marios.splice(indice, 1);
            }

            return;
        }

        // Eliminar el elemento del escenario
        this.elemento.remove();

        // Restar una vida
        vidas--;

        // Actualizar contador
        actualizarVidas();

        // Eliminar el objeto del array
        const indice = marios.indexOf(this);

        if (indice !== -1) {
            marios.splice(indice, 1);
        }

        // Comprobar si el personaje muerto era el activo
        if (marioActivo === this) {

            marioActivo = marios.length > 0 ? marios[0] : null;
        }

        // Comprobar si quedan vidas
        if (vidas <= 0) {

            juegoTerminado = true;

            marioActivo = null;

            this.mostrarMensaje("GAME OVER");

            return;
        }

        // Mostrar mensaje de muerte
        this.mostrarMensaje(
            `${this.nombre} ha muerto. Vidas restantes: ${vidas}`
        );
    }
}


// ===================================
// 2. PERSONAJES
// ===================================

const ruta = "../assets/css/images/marioBros/super-mario-bross.webp";

const sprite = [
    "mario.webp",
    "luigi.webp",
    "yoshi.webp",
    "bowser.webp",
    "king-boo.webp",
    "lakitu.webp",
    "setaAzul.webp",
    "wario.webp",
];

const nombres = [
    "Mario",
    "Luigi",
    "Yoshi",
    "Bowser",
    "King Boo",
    "Lakitu",
    "Seta Azul",
    "Wario",
];


// ===================================
// 3. VARIABLES DE CONTROL
// ===================================

// Array que almacena todos los objetos Mario
const marios = [];

// Personaje que recibirá las órdenes
let marioActivo = null;

// Contador de personajes
let contadorMario = 0;


// ===================================
// 4. CONTROL DE VIDAS
// ===================================

// Cantidad inicial de vidas
let vidasIniciales = 3;

// Vidas disponibles
let vidas = vidasIniciales;

// Estado del juego
let juegoTerminado = false;


// Actualizar contador de vidas
function actualizarVidas() {

    document.querySelector("#vidas").textContent = `Vidas: ${vidas}`;
}


// Cambiar cantidad de vidas
function cambiarCantidadVidas(cantidad) {

    if (!Number.isInteger(cantidad) || cantidad < 1) {

        console.log("La cantidad de vidas debe ser un número entero mayor que 0.");

        return;
    }

    vidasIniciales = cantidad;
    vidas = vidasIniciales;

    juegoTerminado = false;

    actualizarVidas();
}


// ===================================
// 5. CREAR UN NUEVO MARIO
// ===================================

/**
 * funcion crearMario()
 *
 * @returns {HTMLElement}
 *
 * Crea un nuevo personaje usando los arreglos
 * "nombres" y "sprite".
 */

function crearMario() {

    // Evitar crear personajes después del GAME OVER
    if (juegoTerminado) return;

    contadorMario++;

    const indice = (contadorMario - 1) % nombres.length;

    const nombre = nombres[indice];

    const imagen = ruta.replace(
        "super-mario-bross.webp",
        sprite[indice]
    );

    const nuevoMario = new Mario(nombre, imagen);

    // Registrar personaje
    marios.push(nuevoMario);

    // Convertirlo en personaje activo
    marioActivo = nuevoMario;

    nuevoMario.mostrarMensaje(`${nombre} ha sido creado.`);

    return nuevoMario;
}


// ===================================
// 6. CAMBIAR MARIO ACTIVO
// ===================================

/**
 * cambiarMarioActivo()
 *
 * Cambia el elemento Mario activo.
 */

function cambiarMarioActivo() {

    // Comprobar que existen personajes
    if (marios.length === 0) return;

    // Buscar el índice del personaje activo
    let indice = marios.indexOf(marioActivo);

    // Seleccionar el siguiente personaje
    indice = (indice + 1) % marios.length;

    // Actualizar personaje activo
    marioActivo = marios[indice];

    // Mostrar mensaje
    marioActivo.mostrarMensaje(
        `${marioActivo.nombre} es ahora el personaje activo.`
    );
}


// ===================================
// 7. EVENTOS DEL TECLADO
// ===================================

document.addEventListener("keydown", (evento) => {

    // CREAR PERSONAJE
    if (evento.code === "Enter") {

        if (!juegoTerminado) {
            crearMario();
        }

        return;
    }

    // Evitar acciones si el juego terminó
    // o no hay ningún personaje activo
    if (juegoTerminado || !marioActivo) return;

    // Evitar acciones mientras Mario está muriendo
    if (marioActivo.muriendo) return;


    // SALTAR CON ESPACIO
    if (evento.code === "Space") {

        evento.preventDefault();

        marioActivo.saltar();

        return;
    }


    // MOVIMIENTO Y TRANSFORMACIONES
    switch (evento.key) {

        // AVANZAR
        case "ArrowRight":

            evento.preventDefault();

            marioActivo.avanzar(800);

            break;


        // RETROCEDER
        case "ArrowLeft":

            evento.preventDefault();

            marioActivo.retroceder(800);

            break;


        // SALTAR
        case "ArrowUp":

            evento.preventDefault();

            marioActivo.saltar();

            break;


        // AUMENTAR
        case "a":

            marioActivo.aumentar();

            break;


        // ENCOGER
        case "e":

            marioActivo.encoger();

            break;


        // ROTAR
        case "r":

            marioActivo.rotar(90);

            break;


        // DUPLICAR
        case "d":

            marioActivo.duplicar();

            break;


        // REINICIAR POSICIÓN
        case "Backspace":

            evento.preventDefault();

            marioActivo.reiniciar();

            break;


        // CAMBIAR PERSONAJE
        case "Tab":

            evento.preventDefault();

            cambiarMarioActivo();

            break;
    }

});


// ===================================
// 8. INICIALIZAR CONTADOR DE VIDAS
// ===================================

actualizarVidas();
