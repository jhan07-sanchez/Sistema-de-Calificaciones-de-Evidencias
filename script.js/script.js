var calificacionSeleccionada = '';
var calificaciones = [];
var calificacionEditando = null; // Para almacenar el ID del registro que se está editando
var evidenciasPersonalizadas = []; // Para almacenar las evidencias personalizadas

cargarCalificaciones();
cargarEvidenciasPersonalizadas();

var botonesCalificacion = document.querySelectorAll('.btn-calificacion');
for (var i = 0; i < botonesCalificacion.length; i++) {
    botonesCalificacion[i].addEventListener('click', function() {
        var todosLosBotones = document.querySelectorAll('.btn-calificacion');
        for (var j = 0; j < todosLosBotones.length; j++) {
            todosLosBotones[j].classList.remove('selected-a', 'selected-d');
        }
        
        calificacionSeleccionada = this.getAttribute('data-calificacion');
        
        if (calificacionSeleccionada === 'A') {
            this.classList.add('selected-a');
        } else {
            this.classList.add('selected-d');
        }
    });
}

document.getElementById('formCalificacion').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var nombre = document.getElementById('nombre').value.trim();
    var evidencia = document.getElementById('evidencia').value;
    
    if (!nombre) {
        alert('Por favor ingresa tu nombre');
        return;
    }
    
    if (!evidencia) {
        alert('Por favor selecciona una evidencia');
        return;
    }
    
    if (!calificacionSeleccionada) {
        alert('Por favor selecciona una calificación (A o D)');
        return;
    }
    
    // Si estamos editando un registro existente
    if (calificacionEditando !== null) {
        // Buscar y actualizar el registro
        for (var i = 0; i < calificaciones.length; i++) {
            if (calificaciones[i].id === calificacionEditando) {
                calificaciones[i].nombre = nombre;
                calificaciones[i].evidencia = evidencia;
                calificaciones[i].calificacion = calificacionSeleccionada;
                calificaciones[i].fecha = new Date().toLocaleString('es-ES');
                break;
            }
        }
        
        // Guardar en localStorage
        localStorage.setItem('calificaciones-evidencias', JSON.stringify(calificaciones));
        
        mostrarCalificaciones();
        limpiarFormulario();
        calificacionEditando = null;
        
        // Cambiar el texto del botón de vuelta a "Registrar"
        document.querySelector('.btn-submit').textContent = 'Registrar Calificación';
        
        alert('¡Calificación actualizada exitosamente!');
    } else {
        // Crear nuevo registro
        var nuevaCalificacion = {
            id: Date.now(),
            nombre: nombre,
            evidencia: evidencia,
            calificacion: calificacionSeleccionada,
            fecha: new Date().toLocaleString('es-ES')
        };
        
        calificaciones.push(nuevaCalificacion);
        
        // Guardar en localStorage para persistencia
        localStorage.setItem('calificaciones-evidencias', JSON.stringify(calificaciones));
        
        mostrarCalificaciones();
        limpiarFormulario();
        
        alert('¡Calificación registrada exitosamente!');
    }
});

function limpiarFormulario() {
    document.getElementById('nombre').value = '';
    document.getElementById('evidencia').value = '';
    calificacionSeleccionada = '';
    var todosLosBotones = document.querySelectorAll('.btn-calificacion');
    for (var k = 0; k < todosLosBotones.length; k++) {
        todosLosBotones[k].classList.remove('selected-a', 'selected-d');
    }
}

function cargarCalificaciones() {
    var datosGuardados = localStorage.getItem('calificaciones-evidencias');
    if (datosGuardados) {
        calificaciones = JSON.parse(datosGuardados);
        mostrarCalificaciones();
    }
}

function mostrarCalificaciones() {
    var aprobados = [];
    var reprobados = [];
    
    for (var i = 0; i < calificaciones.length; i++) {
        if (calificaciones[i].calificacion === 'A') {
            aprobados.push(calificaciones[i]);
        } else {
            reprobados.push(calificaciones[i]);
        }
    }
    
    document.getElementById('contadorAprobados').textContent = aprobados.length;
    document.getElementById('contadorReprobados').textContent = reprobados.length;
    
    var listaAprobados = document.getElementById('listaAprobados');
    if (aprobados.length === 0) {
        listaAprobados.innerHTML = '<div class="empty-state">Aún no hay registros de aprobados</div>';
    } else {
        var htmlAprobados = '';
        for (var i = 0; i < aprobados.length; i++) {
            var cal = aprobados[i];
            htmlAprobados += '<div class="resultado-item aprobado" data-id="' + cal.id + '">';
            htmlAprobados += '<div class="item-content">';
            htmlAprobados += '<strong>' + cal.nombre + '</strong>';
            htmlAprobados += '<span class="evidencia-tag">' + cal.evidencia + '</span>';
            htmlAprobados += '<br><small>' + cal.fecha + '</small>';
            htmlAprobados += '</div>';
            htmlAprobados += '<div class="item-actions">';
            htmlAprobados += '<button class="btn-editar" onclick="editarCalificacion(' + cal.id + ')">✏️</button>';
            htmlAprobados += '<button class="btn-borrar" onclick="borrarCalificacion(' + cal.id + ')">🗑️</button>';
            htmlAprobados += '</div>';
            htmlAprobados += '</div>';
        }
        listaAprobados.innerHTML = htmlAprobados;
    }
    
    var listaReprobados = document.getElementById('listaReprobados');
    if (reprobados.length === 0) {
        listaReprobados.innerHTML = '<div class="empty-state">Aún no hay registros de reprobados</div>';
    } else {
        var htmlReprobados = '';
        for (var i = 0; i < reprobados.length; i++) {
            var cal = reprobados[i];
            htmlReprobados += '<div class="resultado-item reprobado" data-id="' + cal.id + '">';
            htmlReprobados += '<div class="item-content">';
            htmlReprobados += '<strong>' + cal.nombre + '</strong>';
            htmlReprobados += '<span class="evidencia-tag">' + cal.evidencia + '</span>';
            htmlReprobados += '<br><small>' + cal.fecha + '</small>';
            htmlReprobados += '</div>';
            htmlReprobados += '<div class="item-actions">';
            htmlReprobados += '<button class="btn-editar" onclick="editarCalificacion(' + cal.id + ')">✏️</button>';
            htmlReprobados += '<button class="btn-borrar" onclick="borrarCalificacion(' + cal.id + ')">🗑️</button>';
            htmlReprobados += '</div>';
            htmlReprobados += '</div>';
        }
        listaReprobados.innerHTML = htmlReprobados;
    }
}

function editarCalificacion(id) {
    // Buscar la calificación por ID
    var calificacion = null;
    for (var i = 0; i < calificaciones.length; i++) {
        if (calificaciones[i].id === id) {
            calificacion = calificaciones[i];
            break;
        }
    }
    
    if (calificacion === null) {
        alert('No se encontró la calificación');
        return;
    }
    
    // Cargar datos en el formulario
    document.getElementById('nombre').value = calificacion.nombre;
    document.getElementById('evidencia').value = calificacion.evidencia;
    
    // Seleccionar el botón de calificación correspondiente
    calificacionSeleccionada = calificacion.calificacion;
    var todosLosBotones = document.querySelectorAll('.btn-calificacion');
    for (var j = 0; j < todosLosBotones.length; j++) {
        todosLosBotones[j].classList.remove('selected-a', 'selected-d');
        if (todosLosBotones[j].getAttribute('data-calificacion') === calificacion.calificacion) {
            if (calificacion.calificacion === 'A') {
                todosLosBotones[j].classList.add('selected-a');
            } else {
                todosLosBotones[j].classList.add('selected-d');
            }
        }
    }
    
    // Guardar el ID del registro que se está editando
    calificacionEditando = id;
    
    // Cambiar el texto del botón a "Actualizar"
    document.querySelector('.btn-submit').textContent = 'Actualizar Calificación';
    
    // Scroll hacia el formulario
    document.querySelector('.card').scrollIntoView({ behavior: 'smooth' });
}

function borrarCalificacion(id) {
    if (!confirm('¿Estás seguro de que deseas eliminar esta calificación?')) {
        return;
    }
    
    // Buscar y eliminar el registro
    for (var i = 0; i < calificaciones.length; i++) {
        if (calificaciones[i].id === id) {
            calificaciones.splice(i, 1);
            break;
        }
    }
    
    // Si se estaba editando ese registro, limpiar el formulario
    if (calificacionEditando === id) {
        limpiarFormulario();
        calificacionEditando = null;
        document.querySelector('.btn-submit').textContent = 'Registrar Calificación';
    }
    
    // Guardar en localStorage
    localStorage.setItem('calificaciones-evidencias', JSON.stringify(calificaciones));
    
    // Actualizar la vista
    mostrarCalificaciones();
    
    alert('Calificación eliminada exitosamente');
}

// Funciones para agregar evidencias personalizadas
function cargarEvidenciasPersonalizadas() {
    var evidenciasGuardadas = localStorage.getItem('evidencias-personalizadas');
    if (evidenciasGuardadas) {
        evidenciasPersonalizadas = JSON.parse(evidenciasGuardadas);
        // Agregar las evidencias personalizadas al select
        for (var i = 0; i < evidenciasPersonalizadas.length; i++) {
            agregarEvidenciaAlSelect(evidenciasPersonalizadas[i]);
        }
        // Mostrar las evidencias personalizadas
        mostrarEvidenciasPersonalizadas();
    } else {
        mostrarEvidenciasPersonalizadas();
    }
}

function agregarEvidenciaAlSelect(nombreEvidencia) {
    var selectEvidencia = document.getElementById('evidencia');
    // Verificar si la evidencia ya existe
    var opciones = selectEvidencia.options;
    for (var i = 0; i < opciones.length; i++) {
        if (opciones[i].value === nombreEvidencia) {
            return; // Ya existe, no agregar
        }
    }
    
    // Crear nueva opción
    var nuevaOpcion = document.createElement('option');
    nuevaOpcion.value = nombreEvidencia;
    nuevaOpcion.textContent = nombreEvidencia;
    selectEvidencia.appendChild(nuevaOpcion);
}

function guardarEvidenciasPersonalizadas() {
    localStorage.setItem('evidencias-personalizadas', JSON.stringify(evidenciasPersonalizadas));
}

// Event listener para el botón de agregar evidencia
document.getElementById('btnAddEvidencia').addEventListener('click', function() {
    var nuevaEvidenciaInput = document.getElementById('nuevaEvidencia');
    var nombreEvidencia = nuevaEvidenciaInput.value.trim();
    
    if (!nombreEvidencia) {
        alert('Por favor ingresa el nombre de la evidencia');
        return;
    }
    
    // Verificar si ya existe
    var selectEvidencia = document.getElementById('evidencia');
    var opciones = selectEvidencia.options;
    for (var i = 0; i < opciones.length; i++) {
        if (opciones[i].value === nombreEvidencia) {
            alert('Esta evidencia ya existe en la lista');
            nuevaEvidenciaInput.value = '';
            return;
        }
    }
    
    // Agregar al array de evidencias personalizadas
    evidenciasPersonalizadas.push(nombreEvidencia);
    guardarEvidenciasPersonalizadas();
    
    // Agregar al select
    agregarEvidenciaAlSelect(nombreEvidencia);
    
    // Seleccionar la nueva evidencia automáticamente
    selectEvidencia.value = nombreEvidencia;
    
    // Limpiar el campo
    nuevaEvidenciaInput.value = '';
    
    // Actualizar la lista de evidencias personalizadas
    mostrarEvidenciasPersonalizadas();
    
    alert('Evidencia agregada exitosamente');
});

// Permitir agregar evidencia con Enter
document.getElementById('nuevaEvidencia').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('btnAddEvidencia').click();
    }
});

// Función para mostrar evidencias personalizadas
function mostrarEvidenciasPersonalizadas() {
    var listaEvidencias = document.getElementById('listaEvidenciasPersonalizadas');
    
    if (evidenciasPersonalizadas.length === 0) {
        listaEvidencias.innerHTML = '<div class="empty-state">Aún no has agregado evidencias personalizadas</div>';
        return;
    }
    
    var html = '';
    for (var i = 0; i < evidenciasPersonalizadas.length; i++) {
        var evidencia = evidenciasPersonalizadas[i];
        html += '<div class="evidencia-personalizada-item" data-indice="' + i + '">';
        html += '<div class="evidencia-personalizada-content">';
        html += '<span class="evidencia-personalizada-nombre">' + evidencia + '</span>';
        html += '</div>';
        html += '<div class="evidencia-personalizada-actions">';
        html += '<button class="btn-editar-evidencia" onclick="editarEvidenciaPersonalizada(' + i + ')">✏️</button>';
        html += '<button class="btn-borrar-evidencia" onclick="borrarEvidenciaPersonalizada(' + i + ')">🗑️</button>';
        html += '</div>';
        html += '</div>';
    }
    
    listaEvidencias.innerHTML = html;
}

// Variable para almacenar el índice de la evidencia que se está editando
var evidenciaEditandoIndice = null;

// Función para editar evidencia personalizada
function editarEvidenciaPersonalizada(indice) {
    if (indice < 0 || indice >= evidenciasPersonalizadas.length) {
        alert('Índice de evidencia no válido');
        return;
    }
    
    var evidenciaActual = evidenciasPersonalizadas[indice];
    var nuevoNombre = prompt('Editar nombre de la evidencia:', evidenciaActual);
    
    if (nuevoNombre === null) {
        // Usuario canceló
        return;
    }
    
    nuevoNombre = nuevoNombre.trim();
    
    if (!nuevoNombre) {
        alert('El nombre de la evidencia no puede estar vacío');
        return;
    }
    
    // Verificar si ya existe otra evidencia con ese nombre
    for (var i = 0; i < evidenciasPersonalizadas.length; i++) {
        if (i !== indice && evidenciasPersonalizadas[i] === nuevoNombre) {
            alert('Ya existe una evidencia con ese nombre');
            return;
        }
    }
    
    // Actualizar el nombre de la evidencia
    var nombreAntiguo = evidenciasPersonalizadas[indice];
    evidenciasPersonalizadas[indice] = nuevoNombre;
    
    // Actualizar en localStorage
    guardarEvidenciasPersonalizadas();
    
    // Actualizar en el select
    var selectEvidencia = document.getElementById('evidencia');
    var opciones = selectEvidencia.options;
    for (var j = 0; j < opciones.length; j++) {
        if (opciones[j].value === nombreAntiguo && esEvidenciaPersonalizada(nombreAntiguo)) {
            opciones[j].value = nuevoNombre;
            opciones[j].textContent = nuevoNombre;
            break;
        }
    }
    
    // Actualizar en las calificaciones existentes que usen esta evidencia
    for (var k = 0; k < calificaciones.length; k++) {
        if (calificaciones[k].evidencia === nombreAntiguo) {
            calificaciones[k].evidencia = nuevoNombre;
        }
    }
    
    // Guardar calificaciones actualizadas
    if (calificaciones.length > 0) {
        localStorage.setItem('calificaciones-evidencias', JSON.stringify(calificaciones));
        mostrarCalificaciones();
    }
    
    // Actualizar la lista de evidencias personalizadas
    mostrarEvidenciasPersonalizadas();
    
    alert('Evidencia actualizada exitosamente');
}

// Función para verificar si una evidencia es personalizada
function esEvidenciaPersonalizada(nombreEvidencia) {
    for (var i = 0; i < evidenciasPersonalizadas.length; i++) {
        if (evidenciasPersonalizadas[i] === nombreEvidencia) {
            return true;
        }
    }
    return false;
}

// Función para borrar evidencia personalizada
function borrarEvidenciaPersonalizada(indice) {
    if (indice < 0 || indice >= evidenciasPersonalizadas.length) {
        alert('Índice de evidencia no válido');
        return;
    }
    
    var evidenciaABorrar = evidenciasPersonalizadas[indice];
    
    // Verificar si hay calificaciones que usen esta evidencia
    var calificacionesUsandoEvidencia = [];
    for (var i = 0; i < calificaciones.length; i++) {
        if (calificaciones[i].evidencia === evidenciaABorrar) {
            calificacionesUsandoEvidencia.push(calificaciones[i]);
        }
    }
    
    if (calificacionesUsandoEvidencia.length > 0) {
        var confirmar = confirm('Esta evidencia está siendo usada en ' + calificacionesUsandoEvidencia.length + ' calificación(es).\n\n¿Estás seguro de que deseas eliminarla?\n\nNota: Las calificaciones no se eliminarán, pero esta evidencia dejará de estar disponible.');
        if (!confirmar) {
            return;
        }
    } else {
        if (!confirm('¿Estás seguro de que deseas eliminar la evidencia "' + evidenciaABorrar + '"?')) {
            return;
        }
    }
    
    // Eliminar del array
    evidenciasPersonalizadas.splice(indice, 1);
    
    // Guardar en localStorage
    guardarEvidenciasPersonalizadas();
    
    // Eliminar del select
    var selectEvidencia = document.getElementById('evidencia');
    var opciones = selectEvidencia.options;
    for (var j = opciones.length - 1; j >= 0; j--) {
        if (opciones[j].value === evidenciaABorrar) {
            // Si está seleccionada, seleccionar la primera opción
            if (selectEvidencia.value === evidenciaABorrar) {
                selectEvidencia.value = '';
            }
            opciones[j].remove();
            break;
        }
    }
    
    // Actualizar la lista de evidencias personalizadas
    mostrarEvidenciasPersonalizadas();
    
    alert('Evidencia eliminada exitosamente');
}
