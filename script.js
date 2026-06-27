/* Estudiantes precargados */

const estudiantes = [
    {
        nombre: "Maria",
        apellidos: "Mora Perez",
        nota: 90
    },
    {
        nombre: "Pedro",
        apellidos: "Sibaja Lopez",
        nota: 60
    },
    {
        nombre: "Marco",
        apellidos: "Rojas Castro",
        nota: 78
    }
];

/* Estructura del formulario */

const formulario = document.getElementById("formEstudiante");
const tablaBody = document.getElementById("tablaBody");
const mensaje = document.getElementById("mensaje");

mostrarEstudiantes();
actualizarResumen();

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const nota = Number(document.getElementById("nota").value);

/* Validaciones del sistema */

    if (nombre === "" || apellidos === "" || isNaN(nota)) {

        mensaje.textContent =
            "Todos los campos son obligatorios.";

        mensaje.className = "error";

        return;
    }

    if (nota < 0 || nota > 100) {

        mensaje.textContent =
            "La nota debe estar entre 0 y 100.";

        mensaje.className = "error";

        return;
    }

    estudiantes.push({
        nombre,
        apellidos,
        nota
    });

    mostrarEstudiantes();
    actualizarResumen();

    formulario.reset();

    mensaje.textContent =
        "Estudiante agregado correctamente.";

    mensaje.className = "exito";
});

/* Función para mostrar estudiantes */

function mostrarEstudiantes() {

    tablaBody.innerHTML = "";

    estudiantes.forEach(estudiante => {

        let claseNota = "";

        if (estudiante.nota >= 80) {
            claseNota = "nota-alta";
        } else if (estudiante.nota < 65) {
            claseNota = "nota-baja";
        }

        tablaBody.innerHTML += `
            <tr>
                <td>${estudiante.nombre}</td>
                <td>${estudiante.apellidos}</td>
                <td class="${claseNota}">
                    ${estudiante.nota}
                </td>
            </tr>
        `;
    });
}

/* Función para actualizar el resumen de los registros*/
function actualizarResumen() {

    let mayor = estudiantes[0];
    let menor = estudiantes[0];
    let suma = 0;

    estudiantes.forEach(estudiante => {

        suma += estudiante.nota;

        if (estudiante.nota > mayor.nota) {
            mayor = estudiante;
        }

        if (estudiante.nota < menor.nota) {
            menor = estudiante;
        }
    });

    let promedio = suma / estudiantes.length;

    document.getElementById("mayorNota").textContent =
        `Mayor Nota: ${mayor.nombre} ${mayor.apellidos} (${mayor.nota})`;

    document.getElementById("promedio").textContent =
        `Promedio General: ${promedio.toFixed(2)}`;

    document.getElementById("menorNota").textContent =
        `Menor Nota: ${menor.nombre} ${menor.apellidos} (${menor.nota})`;
}

/* Función para mostrar estudiantes */
function mostrarEstudiantes() {

    tablaBody.innerHTML = "";

    estudiantes.forEach(estudiante => {

        let claseNota = "";
        let estado = "";
        let claseEstado = "";

        if (estudiante.nota >= 80) {
            claseNota = "nota-alta";
        } else if (estudiante.nota < 65) {
            claseNota = "nota-baja";
        }

/* Estado del estudiante */

        if (estudiante.nota >= 70) {
            estado = "✅ Aprobado";
            claseEstado = "aprobado";
        } else {
            estado = "❌ Reprobado";
            claseEstado = "reprobado";
        }

        tablaBody.innerHTML += `
            <tr>
                <td>${estudiante.nombre}</td>
                <td>${estudiante.apellidos}</td>
                <td class="${claseNota}">
                    ${estudiante.nota}
                </td>
                <td class="${claseEstado}">
                    ${estado}
                </td>
            </tr>
        `;
    });
}