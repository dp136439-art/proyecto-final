// =========================================================
// 1. CONFIGURACIÓN INICIAL Y EFECTOS (CARRUSEL / IMÁGENES)
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    console.log("Sistema del Hospital listo. Bienvenido, Dante.");

    // Lógica de reparación de imágenes: Si una falla, carga la de respaldo
    document.querySelectorAll('img').forEach(img => {
        img.onerror = function() {
            this.src = 'descarga.jfif'; 
        };
    });

    // Aquí puedes añadir la lógica de tu carrusel si la tenías en una función externa
});

// =========================================================
// 2. FUNCIONES DE INTERFAZ (HORARIOS Y ESPECIALIDADES)
// =========================================================
function verHorario(nombre, horario) {
    console.log("Botón presionado para: " + nombre);
    alert("HOSPITAL PHOENIX\n\n" + 
          "Médico/Personal: " + nombre + "\n" +
          "Disponibilidad: " + horario + "\n\n" +
          "Nota: Favor de agendar su cita con anticipación.");
}

function irAEspecialidad(url) {
    console.log("Accediendo a: " + url);
    const nuevaPestana = window.open(url, '_blank');
    if (!nuevaPestana || nuevaPestana.closed || typeof nuevaPestana.closed == 'undefined') {
        window.location.href = url;
    }
}

function anuncioClick(tipo) {
    console.log("El usuario está interesado en: " + tipo);
    alert("Estás siendo redireccionado a nuestra tienda oficial de " + tipo + ".\n¡Aprovecha tus descuentos!");
}

// =========================================================
// 3. NUEVA LÓGICA DE PRE-REGISTRO (MÉTODO POST)
// =========================================================
document.addEventListener('submit', function(e) {
    if (e.target && e.target.id === 'appointmentForm') {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre').value;
        const especialidad = document.getElementById('especialidad').value;

        // Validación de nombre completo (mínimo 10 caracteres) como pediste
        if (nombre.length < 10) {
            alert("Error: Por favor ingresa el nombre completo del paciente.");
            return;
        }

        const folio = "PRE-" + Math.floor(Math.random() * 9000 + 1000);
        const datosCita = {
            paciente: nombre,
            especialidad: especialidad,
            estatus: "Activa / Pendiente"
        };
        
        localStorage.setItem(folio, JSON.stringify(datosCita));
        alert("¡Éxito! Pre-registro completado.\nFolio: " + folio);
        e.target.reset();
    }
});

// =========================================================
// 4. NUEVA LÓGICA DE CONSULTA Y ARCHIVO (MÉTODO GET)
// =========================================================

// Buscar Cita Agendada
function buscarCita() {
    const folioInput = document.getElementById('folioBusqueda').value.trim();
    const tablaNombre = document.getElementById('tabla-nombre');
    const tablaEstatus = document.getElementById('tabla-estatus');
    const resultDiv = document.getElementById('resultadoConsulta');
    
    const datos = localStorage.getItem(folioInput);

    if (datos) {
        const cita = JSON.parse(datos);
        if(tablaNombre) tablaNombre.innerText = cita.paciente;
        if(tablaEstatus) tablaEstatus.innerText = cita.estatus;
        if(resultDiv) resultDiv.innerHTML = `<p style="color:green">✓ Cita encontrada para ${cita.paciente}</p>`;
        alert("Expediente localizado.");
    } else {
        if(resultDiv) resultDiv.innerHTML = `<p style="color:red">✗ Folio no encontrado</p>`;
        alert("Folio no encontrado.");
    }
}

// 1. LÓGICA DE REGISTRO (MÉTODO POST)
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('appointmentForm');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const especialidad = document.getElementById('especialidad').value;

            if (nombre.trim().length < 10) {
                alert("⚠️ Por favor, ingresa el nombre completo del paciente.");
                return;
            }

            // Generar un ID/Folio único
            const folio = "PH-" + Math.floor(Math.random() * 9000 + 1000);

            // Creamos un objeto de paciente con datos médicos aleatorios para el archivo
            const datosPaciente = {
                paciente: nombre,
                especialidad: especialidad,
                estatus: "Confirmada / Activa",
                // Datos simulados para que el archivo clínico se vea completo
                edad: Math.floor(Math.random() * (50 - 18) + 18) + " años",
                sangre: ["O+", "A+", "B+", "AB+"][Math.floor(Math.random() * 4)],
                alergias: "Ninguna detectada",
                fecha: new Date().toLocaleDateString()
            };
            
            // Guardamos en LocalStorage
            localStorage.setItem(folio, JSON.stringify(datosPaciente));

            alert(`✅ REGISTRO EXITOSO\n\nID de Expediente: ${folio}\nPaciente: ${nombre}\n\nUsa este ID en la sección de abajo para ver el archivo clínico.`);
            form.reset();
        });
    }

    // Reparador de imágenes
    document.querySelectorAll('img').forEach(img => {
        img.onerror = function() { this.src = 'descarga.jfif'; };
    });
});

// 2. LÓGICA DE CONSULTA DE CITA (TABLA DE ARRIBA)
function buscarCita() {
    const folioInput = document.getElementById('folioBusqueda').value.trim();
    const tablaNombre = document.getElementById('tabla-nombre');
    const tablaEstatus = document.getElementById('tabla-estatus');
    
    const registro = localStorage.getItem(folioInput);

    if (registro) {
        const datos = JSON.parse(registro);
        if (tablaNombre) tablaNombre.innerText = datos.paciente;
        if (tablaEstatus) tablaEstatus.innerText = datos.estatus;
        alert(`🔍 Cita localizada para: ${datos.paciente}`);
    } else {
        alert("⚠️ Folio no encontrado.");
    }
}

// 3. LÓGICA DEL ARCHIVO CLÍNICO (TABLA DE ABAJO - DINÁMICA)
function consultarArchivo() {
    const idExp = document.getElementById('idPaciente').value.trim();
    
    // Elementos de la interfaz
    const arcNombre = document.getElementById('arc-nombre');
    const arcEdad = document.getElementById('tabla-edad');
    const arcSangre = document.getElementById('tabla-sangre');
    const arcAlergias = document.getElementById('tabla-alergias');
    const listaAtenciones = document.getElementById('lista-atenciones');

    // Buscar en LocalStorage
    const registroEncontrado = localStorage.getItem(idExp);

    if (registroEncontrado) {
        const datos = JSON.parse(registroEncontrado);
        
        // Llenar datos dinámicamente
        arcNombre.innerText = datos.paciente;
        arcEdad.innerText = datos.edad;
        arcSangre.innerText = datos.sangre;
        arcAlergias.innerText = datos.alergias;
        
        listaAtenciones.innerHTML = `
            <li style="padding: 10px; border-bottom: 1px solid #eee; color: #333;">
                <strong>${datos.fecha}:</strong> Ingreso por sistema de Pre-Registro (${datos.especialidad}).
            </li>
            <li style="padding: 10px; border-bottom: 1px solid #eee; color: #333;">
                <strong>Historial:</strong> Paciente nuevo dado de alta en sistema Phoenix.
            </li>
        `;
        
        alert(`📖 Archivo clínico de ${datos.paciente} cargado con éxito.`);
    } 
    // Mantener tus datos por defecto para la entrega
    else if (idExp === "PH-2026-X89") {
        arcNombre.innerText = "Dante Pérez Medina";
        arcEdad.innerText = "20 años";
        arcSangre.innerText = "O Positivo";
        arcAlergias.innerText = "Ninguna";
        listaAtenciones.innerHTML = `<li><strong>23/04/2026:</strong> Salud estable.</li>`;
        alert("📖 Accediendo al historial de Dante.");
    }
    else {
        alert("❌ ID no encontrado. Registra al paciente primero arriba.");
    }
}