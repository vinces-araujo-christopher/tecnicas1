/**
 * Usar operador ternario para validar acceso.
 */
const prompt = require('prompt-sync')();

let edad = parseInt(prompt("Ingrese su edad para ingresar: "));

// Validación con operador ternario
let mensajeAcceso = (edad >= 18) ? "✅ Acceso concedido." : "❌ Acceso denegado. Eres menor de edad.";

console.log(mensajeAcceso);