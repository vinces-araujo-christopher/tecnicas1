/**
 * 
 */

// Importamos la librería prompt-sync
const prompt = require('prompt-sync')();

console.log("--- VALIDADOR DE AÑO BISIESTO ---");

// Solicitamos el año al usuario
let anioIngresado = prompt('Ingrese el año que desea verificar: ');

// Convertimos el texto ingresado a un número entero
let anio = parseInt(anioIngresado);

// Validamos que el usuario haya ingresado un número válido
if (isNaN(anio)) {
  console.log("\n❌ Error: Por favor ingrese un valor numérico válido.");
} else {
  // Aplicamos la lógica matemática del año bisiesto
  // (Divisible por 4 Y NO divisible por 100) O (Divisible por 400)
  if ((anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0)) {
    console.log("\n✅ El año " + anio + " ES bisiesto.");
  } else {
    console.log("\n❌ El año " + anio + " NO es bisiesto.");
  }
}