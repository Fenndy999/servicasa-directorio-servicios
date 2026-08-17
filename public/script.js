const API_URL = '/api/servicios';

const listaServicios = document.getElementById('listaServicios');
const contador = document.getElementById('contador');
const buscar = document.getElementById('buscar');

const seccionDirectorio = document.getElementById('seccionDirectorio');

const formularioPanel = document.getElementById('formularioPanel');
const tituloFormulario = document.getElementById('tituloFormulario');

const btnAgregarPrincipal = document.getElementById('btnAgregarPrincipal');

const menuDirectorio = document.getElementById('menuDirectorio');
const menuAgregar = document.getElementById('menuAgregar');
const menuCategorias = document.getElementById('menuCategorias');
const menuContactos = document.getElementById('menuContactos');
const menuSolicitudes = document.getElementById('menuSolicitudes');
const menuConfiguracion = document.getElementById('menuConfiguracion');

const panelCategorias = document.getElementById('panelCategorias');
const cerrarCategorias = document.getElementById('cerrarCategorias');

const btnGuardar = document.getElementById('btnGuardar');
const btnCancelar = document.getElementById('btnCancelar');
const cerrarFormulario = document.getElementById('cerrarFormulario');

const servicioId = document.getElementById('servicioId');
const nombre = document.getElementById('nombre');
const telefono = document.getElementById('telefono');
const correo = document.getElementById('correo');
const servicio = document.getElementById('servicio');
const empresa = document.getElementById('empresa');
const zona = document.getElementById('zona');
const notas = document.getElementById('notas');

const panelSolicitudes = document.getElementById('panelSolicitudes');
const formularioSolicitud = document.getElementById('formularioSolicitud');
const btnNuevaSolicitud = document.getElementById('btnNuevaSolicitud');
const cerrarSolicitud = document.getElementById('cerrarSolicitud');
const cancelarSolicitud = document.getElementById('cancelarSolicitud');
const guardarSolicitud = document.getElementById('guardarSolicitud');
const listaSolicitudes = document.getElementById('listaSolicitudes');

const solicitudNombre = document.getElementById('solicitudNombre');
const solicitudTelefono = document.getElementById('solicitudTelefono');
const solicitudServicio = document.getElementById('solicitudServicio');
const solicitudZona = document.getElementById('solicitudZona');
const solicitudDescripcion = document.getElementById('solicitudDescripcion');

const panelConfiguracion = document.getElementById('panelConfiguracion');
const configNombre = document.getElementById('configNombre');
const guardarConfiguracion = document.getElementById('guardarConfiguracion');
const limpiarFavoritos = document.getElementById('limpiarFavoritos');
const limpiarSolicitudes = document.getElementById('limpiarSolicitudes');

const nombreSuperior = document.getElementById('nombreSuperior');
const nombreLateral = document.getElementById('nombreLateral');
const avatarLateral = document.getElementById('avatarLateral');

let todosLosServicios = [];
let vistaActual = 'todos';

let favoritos = [];

try {
    favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
} catch {
    favoritos = [];
}

let solicitudes = [];

try {
    solicitudes = JSON.parse(localStorage.getItem('solicitudes')) || [];
} catch {
    solicitudes = [];
}

let nombreUsuario =
    localStorage.getItem('nombreUsuario') || 'Usuario';

function normalizarTexto(texto) {
    return String(texto || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
}

function activarMenu(menuSeleccionado) {
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('activo');
    });

    if (menuSeleccionado) {
        menuSeleccionado.classList.add('activo');
    }
}

function ocultarSecciones() {
    seccionDirectorio.classList.add('oculto');
    panelSolicitudes.classList.add('oculto');
    panelConfiguracion.classList.add('oculto');
}

function mostrarDirectorio() {
    ocultarSecciones();
    seccionDirectorio.classList.remove('oculto');
}

function actualizarNombreUsuario() {
    nombreSuperior.textContent = nombreUsuario;
    nombreLateral.textContent = nombreUsuario;

    const primeraLetra =
        nombreUsuario.trim().charAt(0).toUpperCase() || 'U';

    avatarLateral.textContent = primeraLetra;
}

async function cargarServicios() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error();
        }

        todosLosServicios = await respuesta.json();

        if (vistaActual === 'favoritos') {
            mostrarFavoritos();
        } else {
            mostrarServicios(todosLosServicios);
        }

    } catch {
        listaServicios.innerHTML =
            '<div class="vacio">No se pudo cargar la información.</div>';

        contador.textContent =
            'Mostrando 0 profesionales';
    }
}

function obtenerIcono(tipo) {
    const texto = normalizarTexto(tipo);

    if (texto.includes('plom')) {
        return '🚰';
    }

    if (texto.includes('electric')) {
        return '⚡';
    }

    if (texto.includes('mec')) {
        return '🚗';
    }

    if (
        texto.includes('jardin') ||
        texto.includes('poda')
    ) {
        return '🌱';
    }

    if (texto.includes('pint')) {
        return '🖌️';
    }

    return '🧰';
}

function esFavorito(id) {
    return favoritos.includes(id);
}

function guardarFavoritos() {
    localStorage.setItem(
        'favoritos',
        JSON.stringify(favoritos)
    );
}

function alternarFavorito(id) {
    if (esFavorito(id)) {
        favoritos = favoritos.filter(
            favoritoId => favoritoId !== id
        );
    } else {
        favoritos.push(id);
    }

    guardarFavoritos();

    if (vistaActual === 'favoritos') {
        mostrarFavoritos();
    } else {
        mostrarServicios(todosLosServicios);
    }
}

function mostrarServicios(datos) {
    listaServicios.innerHTML = '';

    contador.textContent =
        `Mostrando ${datos.length} profesional${datos.length === 1 ? '' : 'es'}`;

    if (datos.length === 0) {
        listaServicios.innerHTML =
            '<div class="vacio">No hay profesionales registrados.</div>';

        return;
    }

    datos.forEach(item => {
        const fila = document.createElement('div');

        fila.className = 'fila fila-profesional';

        const estrella =
            esFavorito(item._id) ? '★' : '☆';

        fila.innerHTML = `
            <div class="profesional-info">

                <div class="icono-servicio">
                    ${obtenerIcono(item.servicio)}
                </div>

                <div>
                    <strong>${item.nombre}</strong>
                    <span class="tipo-servicio">${item.servicio}</span>
                </div>

            </div>

            <div>
                <span class="etiqueta">
                    ${item.servicio}
                </span>
            </div>

            <div class="contacto">
                <span>☎ ${item.telefono}</span>
                <span>✉ ${item.correo}</span>
            </div>

            <div>
                ${item.empresa || 'Independiente'}
            </div>

            <div class="zona">
                📍 ${item.zona}
            </div>

            <div class="acciones">

                <button
                    class="btn-favorito ${esFavorito(item._id) ? 'favorito-activo' : ''}"
                    onclick="alternarFavorito('${item._id}')"
                >
                    ${estrella}
                </button>

                <button
                    class="btn-editar"
                    onclick='editarServicio(${JSON.stringify(item)})'
                >
                    ✎
                </button>

                <button
                    class="btn-eliminar"
                    onclick="eliminarServicio('${item._id}')"
                >
                    🗑
                </button>

            </div>
        `;

        listaServicios.appendChild(fila);
    });
}

function abrirFormulario() {
    mostrarDirectorio();

    vistaActual = 'todos';

    panelCategorias.classList.add('oculto');

    formularioPanel.classList.remove('oculto');

    formularioPanel.scrollIntoView({
        behavior: 'smooth'
    });
}

function cerrarPanel() {
    limpiarFormulario();
    formularioPanel.classList.add('oculto');
}

async function guardarServicio() {
    const datos = {
        nombre: nombre.value.trim(),
        telefono: telefono.value.trim(),
        correo: correo.value.trim(),
        servicio: servicio.value.trim(),
        empresa: empresa.value.trim(),
        zona: zona.value.trim(),
        notas: notas.value.trim()
    };

    if (
        datos.nombre === '' ||
        datos.telefono === '' ||
        datos.correo === '' ||
        datos.servicio === '' ||
        datos.zona === ''
    ) {
        alert('Completa los campos obligatorios.');
        return;
    }

    try {
        let respuesta;

        if (servicioId.value === '') {
            respuesta = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(datos)
            });
        } else {
            respuesta = await fetch(
                `${API_URL}/${servicioId.value}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(datos)
                }
            );
        }

        if (!respuesta.ok) {
            throw new Error();
        }

        cerrarPanel();
        vistaActual = 'todos';

        await cargarServicios();

    } catch {
        alert('Ocurrió un error al guardar el profesional.');
    }
}

function editarServicio(item) {
    servicioId.value = item._id;

    nombre.value = item.nombre;
    telefono.value = item.telefono;
    correo.value = item.correo;
    servicio.value = item.servicio;
    empresa.value = item.empresa || '';
    zona.value = item.zona;
    notas.value = item.notas || '';

    tituloFormulario.textContent =
        'Editar profesional';

    btnGuardar.textContent =
        'Actualizar';

    activarMenu(menuAgregar);

    abrirFormulario();
}

async function eliminarServicio(id) {
    const confirmar =
        confirm('¿Deseas eliminar este profesional?');

    if (!confirmar) {
        return;
    }

    try {
        const respuesta = await fetch(
            `${API_URL}/${id}`,
            {
                method: 'DELETE'
            }
        );

        if (!respuesta.ok) {
            throw new Error();
        }

        favoritos = favoritos.filter(
            favoritoId => favoritoId !== id
        );

        guardarFavoritos();

        await cargarServicios();

    } catch {
        alert('No se pudo eliminar el profesional.');
    }
}

function limpiarFormulario() {
    servicioId.value = '';

    nombre.value = '';
    telefono.value = '';
    correo.value = '';
    servicio.value = '';
    empresa.value = '';
    zona.value = '';
    notas.value = '';

    tituloFormulario.textContent =
        'Agregar profesional';

    btnGuardar.textContent =
        'Guardar';
}

function filtrarServicios() {
    vistaActual = 'todos';

    const termino = normalizarTexto(buscar.value);

    const resultados =
        todosLosServicios.filter(item => {
            return (
                normalizarTexto(item.nombre).includes(termino) ||
                normalizarTexto(item.servicio).includes(termino) ||
                normalizarTexto(item.empresa).includes(termino) ||
                normalizarTexto(item.zona).includes(termino)
            );
        });

    mostrarServicios(resultados);
}

function filtrarPorCategoria(categoria) {
    vistaActual = 'todos';

    const categoriaNormalizada =
        normalizarTexto(categoria);

    if (categoriaNormalizada === '') {
        mostrarServicios(todosLosServicios);
        return;
    }

    const resultados =
        todosLosServicios.filter(item =>
            normalizarTexto(item.servicio)
                .includes(categoriaNormalizada)
        );

    mostrarServicios(resultados);
}

function abrirCategorias() {
    mostrarDirectorio();

    vistaActual = 'todos';

    formularioPanel.classList.add('oculto');

    panelCategorias.classList.remove('oculto');
}

function mostrarFavoritos() {
    mostrarDirectorio();

    vistaActual = 'favoritos';

    formularioPanel.classList.add('oculto');
    panelCategorias.classList.add('oculto');

    const contactosFavoritos =
        todosLosServicios.filter(item =>
            favoritos.includes(item._id)
        );

    mostrarServicios(contactosFavoritos);
}

function guardarSolicitudesLocal() {
    localStorage.setItem(
        'solicitudes',
        JSON.stringify(solicitudes)
    );
}

function abrirSolicitudes() {
    ocultarSecciones();

    panelSolicitudes.classList.remove('oculto');

    formularioSolicitud.classList.add('oculto');

    mostrarSolicitudes();
}

function abrirNuevaSolicitud() {
    formularioSolicitud.classList.remove('oculto');
}

function cerrarFormularioSolicitud() {
    limpiarSolicitud();
    formularioSolicitud.classList.add('oculto');
}

function limpiarSolicitud() {
    solicitudNombre.value = '';
    solicitudTelefono.value = '';
    solicitudServicio.value = '';
    solicitudZona.value = '';
    solicitudDescripcion.value = '';
}

function crearSolicitud() {
    const nuevaSolicitud = {
        id: Date.now(),
        nombre: solicitudNombre.value.trim(),
        telefono: solicitudTelefono.value.trim(),
        servicio: solicitudServicio.value,
        zona: solicitudZona.value.trim(),
        descripcion: solicitudDescripcion.value.trim(),
        estado: 'Pendiente'
    };

    if (
        nuevaSolicitud.nombre === '' ||
        nuevaSolicitud.telefono === '' ||
        nuevaSolicitud.servicio === '' ||
        nuevaSolicitud.zona === '' ||
        nuevaSolicitud.descripcion === ''
    ) {
        alert('Completa todos los campos de la solicitud.');
        return;
    }

    solicitudes.unshift(nuevaSolicitud);

    guardarSolicitudesLocal();

    cerrarFormularioSolicitud();

    mostrarSolicitudes();
}

function mostrarSolicitudes() {
    listaSolicitudes.innerHTML = '';

    if (solicitudes.length === 0) {
        listaSolicitudes.innerHTML = `
            <div class="solicitudes-vacio">
                <span>💬</span>
                <h3>No hay solicitudes registradas</h3>
                <p>Cuando registres una solicitud aparecerá aquí.</p>
            </div>
        `;

        return;
    }

    solicitudes.forEach(item => {
        const tarjeta = document.createElement('div');

        tarjeta.className = 'tarjeta-solicitud';

        tarjeta.innerHTML = `
            <div class="solicitud-icono">
                ${obtenerIcono(item.servicio)}
            </div>

            <div class="solicitud-informacion">

                <div class="solicitud-superior">
                    <div>
                        <h3>${item.servicio}</h3>
                        <span>${item.nombre}</span>
                    </div>

                    <span class="estado-solicitud ${item.estado === 'Atendida' ? 'atendida' : ''}">
                        ${item.estado}
                    </span>
                </div>

                <div class="datos-solicitud">
                    <span>☎ ${item.telefono}</span>
                    <span>📍 ${item.zona}</span>
                </div>

                <p>${item.descripcion}</p>

            </div>

            <div class="acciones-solicitud">

                <button
                    class="btn-atender"
                    onclick="cambiarEstadoSolicitud(${item.id})"
                >
                    ✓
                </button>

                <button
                    class="btn-eliminar"
                    onclick="eliminarSolicitud(${item.id})"
                >
                    🗑
                </button>

            </div>
        `;

        listaSolicitudes.appendChild(tarjeta);
    });
}

function cambiarEstadoSolicitud(id) {
    solicitudes = solicitudes.map(item => {
        if (item.id === id) {
            return {
                ...item,
                estado:
                    item.estado === 'Pendiente'
                        ? 'Atendida'
                        : 'Pendiente'
            };
        }

        return item;
    });

    guardarSolicitudesLocal();
    mostrarSolicitudes();
}

function eliminarSolicitud(id) {
    const confirmar =
        confirm('¿Deseas eliminar esta solicitud?');

    if (!confirmar) {
        return;
    }

    solicitudes = solicitudes.filter(
        item => item.id !== id
    );

    guardarSolicitudesLocal();
    mostrarSolicitudes();
}

function abrirConfiguracion() {
    ocultarSecciones();

    panelConfiguracion.classList.remove('oculto');

    configNombre.value = nombreUsuario;
}

function guardarNombreConfiguracion() {
    const nuevoNombre =
        configNombre.value.trim();

    if (nuevoNombre === '') {
        alert('Escribe un nombre.');
        return;
    }

    nombreUsuario = nuevoNombre;

    localStorage.setItem(
        'nombreUsuario',
        nombreUsuario
    );

    actualizarNombreUsuario();

    alert('Configuración guardada.');
}

function borrarFavoritos() {
    const confirmar =
        confirm('¿Deseas eliminar todos tus favoritos?');

    if (!confirmar) {
        return;
    }

    favoritos = [];

    guardarFavoritos();

    alert('Favoritos eliminados.');
}

function borrarSolicitudes() {
    const confirmar =
        confirm('¿Deseas eliminar todas las solicitudes?');

    if (!confirmar) {
        return;
    }

    solicitudes = [];

    guardarSolicitudesLocal();

    alert('Solicitudes eliminadas.');
}

menuDirectorio.addEventListener('click', () => {
    activarMenu(menuDirectorio);

    mostrarDirectorio();

    vistaActual = 'todos';

    formularioPanel.classList.add('oculto');
    panelCategorias.classList.add('oculto');

    buscar.value = '';

    mostrarServicios(todosLosServicios);
});

menuAgregar.addEventListener('click', () => {
    activarMenu(menuAgregar);
    abrirFormulario();
});

btnAgregarPrincipal.addEventListener('click', () => {
    activarMenu(menuAgregar);
    abrirFormulario();
});

menuCategorias.addEventListener('click', () => {
    activarMenu(menuCategorias);
    abrirCategorias();
});

menuContactos.addEventListener('click', () => {
    activarMenu(menuContactos);
    mostrarFavoritos();
});

menuSolicitudes.addEventListener('click', () => {
    activarMenu(menuSolicitudes);
    abrirSolicitudes();
});

menuConfiguracion.addEventListener('click', () => {
    activarMenu(menuConfiguracion);
    abrirConfiguracion();
});

btnGuardar.addEventListener('click', guardarServicio);
btnCancelar.addEventListener('click', cerrarPanel);
cerrarFormulario.addEventListener('click', cerrarPanel);

cerrarCategorias.addEventListener('click', () => {
    panelCategorias.classList.add('oculto');
});

buscar.addEventListener('input', filtrarServicios);

btnNuevaSolicitud.addEventListener(
    'click',
    abrirNuevaSolicitud
);

cerrarSolicitud.addEventListener(
    'click',
    cerrarFormularioSolicitud
);

cancelarSolicitud.addEventListener(
    'click',
    cerrarFormularioSolicitud
);

guardarSolicitud.addEventListener(
    'click',
    crearSolicitud
);

guardarConfiguracion.addEventListener(
    'click',
    guardarNombreConfiguracion
);

limpiarFavoritos.addEventListener(
    'click',
    borrarFavoritos
);

limpiarSolicitudes.addEventListener(
    'click',
    borrarSolicitudes
);

document
    .querySelectorAll('.categoria')
    .forEach(boton => {

        boton.addEventListener('click', () => {

            document
                .querySelectorAll('.categoria')
                .forEach(elemento =>
                    elemento.classList.remove('activa')
                );

            boton.classList.add('activa');

            filtrarPorCategoria(
                boton.dataset.categoria
            );
        });
    });

document
    .querySelectorAll('.tarjeta-categoria')
    .forEach(tarjeta => {

        tarjeta.addEventListener('click', () => {

            filtrarPorCategoria(
                tarjeta.dataset.categoria
            );

            panelCategorias.classList.add('oculto');
        });
    });

actualizarNombreUsuario();
cargarServicios();