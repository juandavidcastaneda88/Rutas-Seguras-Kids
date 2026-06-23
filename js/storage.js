const CLAVE_RUTAS = "rutas-seguras-kids:routes";
const CLAVE_ESTUDIANTES = "rutas-seguras-kids:students";

let rutas = [];
let estudiantes = [];

function guardarEstudiantes() {
  localStorage.setItem(CLAVE_ESTUDIANTES, JSON.stringify(estudiantes));
}
guardarRutas();
  guardarEstudiantes();