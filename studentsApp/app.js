const API_URL = "http://localhost:3000/api/students";

const tableBody = document.getElementById("students-body");
const toastContainer = document.getElementById("toast-container");

// Banner que muestra el mensaje
function mostrarDatos(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  toast.innerHTML = `
        <span class="toast-message">${message}</span>
    `;

  toastContainer.appendChild(toast);

  // Quita el mensaje despues de 3 segundos
  setTimeout(() => {
    toast.classList.add("hide");
    // Quita el mensaje del DOM despues de la animacion
    setTimeout(() => {
      if (toastContainer.contains(toast)) {
        toastContainer.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

// Table Rendering Function
function renderTable(students) {
  tableBody.innerHTML = ""; // Clear existing rows

  if (!students || students.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="4" class="empty-state">No hay estudiantes cargados.</td></tr>`;
    return;
  }

  students.forEach(student => {
    const row = document.createElement("tr");

    row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.age}</td>
        `;

    tableBody.appendChild(row);
  });
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("age").value = "";
}

function obtenerFormulario() {
  return {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    age: Number(document.getElementById("age").value)
  };
}

// Validation helper
function isFormValid(student) {
  if (!student.name || !student.email || !student.age) {
    mostrarDatos("Todos los campos son obligatorios", "error");
    return false;
  }
  return true;
}

// GET con fetch()
async function getStudentsFetch() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();
    renderTable(data);
    mostrarDatos("Estudiantes actualizados con Fetch", "success");
  } catch (error) {
    mostrarDatos(`Error al obtener con Fetch: ${error.message}`, "error");
  }
}

// GET con Axios
async function getStudentsAxios() {
  try {
    const response = await axios.get(API_URL);
    renderTable(response.data);
    mostrarDatos("Estudiantes actualizados con Axios", "success");
  } catch (error) {
    mostrarDatos(`Error al obtener con Axios: ${error.message}`, "error");
  }
}

// POST con fetch()
async function createStudentFetch() {
  // Obtiene los valores capturados del formulario
  const newStudent = obtenerFormulario();
  if (!isFormValid(newStudent)) return;

  try {
    // Se envía petición POST usando fetch()
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newStudent)
    });

    // Validación de la respuesta
    if (!response.ok) {
      throw new Error('Error al crear estudiante: ' + response.status);
    }

    // Convierte la respuesta del servidor a JSON
    await response.json();
    // Muestra el resultado en pantalla
    mostrarDatos("Estudiante guardado con éxito (Fetch)", "success");
    clearForm();
  } catch (error) {
    mostrarDatos(`No se pudo guardar: ${error.message}`, "error");
  }
}

// POST con Axios
async function createStudentAxios() {
  // Obtiene los valores del formulario
  const newStudent = obtenerFormulario();
  if (!isFormValid(newStudent)) return;

  try {
    // Envía una petición POST usando axios
    await axios.post(API_URL, newStudent);
    // Muestra la respuesta en pantalla
    mostrarDatos("Estudiante guardado con éxito (Axios)", "success");
    clearForm();
  } catch (error) {
    mostrarDatos(`Hubo un error al registrar: ${error.message}`, "error");
  }
}

