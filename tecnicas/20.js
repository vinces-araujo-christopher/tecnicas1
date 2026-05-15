/**
 * Mostrar números del 1 al 10 con for.
 */
const prompt = require("prompt-sync")();

let suma = 0;

// 1. Pedimos el primer número antes de iniciar el bucle
let numero = parseFloat(prompt("Ingrese un número para sumar (ingrese 0 para terminar): "));

// 2. El bucle se ejecutará mientras el número ingresado NO sea 0
while (numero !== 0) {
    
    // Validamos que sea un número válido antes de sumarlo
    if (!isNaN(numero)) {
        suma += numero; // Esto es igual a decir: suma = suma + numero
    } else {
        console.log("Error: Ingrese un número válido.");
    }
    
    // 3. Volvemos a pedir un número para la siguiente vuelta
    numero = parseFloat(prompt("Ingrese otro número (ingrese 0 para terminar): "));
}

// 4. Mostramos el resultado final cuando el usuario ingresa 0 y el bucle termina
console.log(`Bucle terminado. La suma total es: ${suma}`);