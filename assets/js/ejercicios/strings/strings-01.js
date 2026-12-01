function generarUsuario({nombre, apellido}) {

    const nombreLimpio = nombre.trim();
    const apellidoLimpio = apellido.trim();

    const inicialNombre = nombreLimpio.charAt(0);
    const inicialApellido = apellidoLimpio.charAt(0);

    const iniciales = `${inicialNombre}.${inicialApellido}.`.toUpperCase();

    const apellidoJunto = apellidoLimpio.replaceAll(" ", "");

    const usuario = `${inicialNombre}${apellidoJunto}.`.toLowerCase();

    const longitudNombre = usuario.length;

    return { iniciales, usuario, longitudNombre };

}

export function iniciar () {
    const formUsuario = document.querySelector("#formUsuario");
    const salidaUsuario = formUsuario.querySelector("output");

    let message = "";

    formUsuario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const datos = new FormData(formUsuario);

        const nombre = datos.get("usuarioNombre");
        const apellido = datos.get("usuarioApellido");

        const resultado = generarUsuario({nombre, apellido});

        message = `Iniciales: ${ resultado.iniciales }`;
        message += ` | `;
        message += `Usuario: ${ resultado.usuario }`;
        message += ` | `;
        message += `Longitud: ${ resultado.longitudNombre }`;

        salidaUsuario.textContent = message;
    })
}