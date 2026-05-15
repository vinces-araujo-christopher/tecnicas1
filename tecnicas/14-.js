/**
 * Presentar un Menú con opciones básicas. Solicitar al usuario que elija una opción,
presentar la funcionalidad seleccionada o caso contrario presentar mensaje de error.
 */

// Importamos la librería prompt-sync
const prompt = require('prompt-sync')();

// Variable para controlar el bucle del menú
let continuar = true;

while (continuar) {
  // Presentamos el menú en consola
  console.log("\n--- MENÚ PRINCIPAL ---");
  console.log("1. Saludar");
  console.log("2. Mostrar fecha");
  console.log("3. Mostrar un mensaje motivacional");
  console.log("4. Salir");

  // Solicitamos al usuario que elija una opción
  let opcion = prompt('Elija una opción (1-4): ');

  // Evaluamos la opción ingresada usando un switch
  switch (opcion) {
    case '1':
      console.log("\n👋 ¡Hola! Qué gusto verte por aquí. Que tengas un excelente día.");
      break;
      
    case '2':
      let fechaActual = new Date();
      console.log("\n📅 La fecha y hora actual es: " + fechaActual.toLocaleString());
      break;
      
    case '3':
      console.log("\n💪 ¡No te rindas! Cada línea de código que escribes te hace mejor programador.");
      break;
      
    case '4':
      console.log("\nSaliendo del programa. ¡Hasta luego!");
      continuar = false; // Cambiamos la variable a false para romper el bucle
      break;
      
    default:
      // Caso contrario: presentamos el mensaje de error si no elige 1, 2, 3 o 4
      console.log("\n❌ Error: Opción no válida. Por favor, ingrese un número del 1 al 4.");
      break;
  }
}