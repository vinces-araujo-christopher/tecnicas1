/**
 * Un docente necesita evaluar el rendimiento de sus estudiantes. Solicite la nota de un
estudiante (0 a 10), valide que esté dentro del rango correcto y Muestre la letra y el
mensaje correspondiente.
 */
const prompt = require('prompt-sync')();

// Usamos parseInt para que solo lea enteros
let nota = parseInt(prompt("Ingrese la nota del estudiante: "));

// Agregamos isNaN para atajar el texto
if (isNaN(nota) || nota < 0 || nota > 10) {
    console.log("Nota inválida. Debe estar entre 0 y 10.");
} else if (nota >= 9 && nota <= 10) {
    console.log("A - Excelente");
} else if (nota >= 7 && nota <= 8) {
    console.log("B - Bueno");
} else if (nota >= 5 && nota <= 6) {
    console.log("C - Regular");
} else {
    console.log("D - Reprobado");
}