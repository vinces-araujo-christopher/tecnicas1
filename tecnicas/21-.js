/**
 * Solicite al usuario ingresar un número por teclado y presente la tabla de multiplicar de
ese número.
 */

const prompt = require("prompt-sync")();

// 1. Solicitamos el número al usuario
let numero = parseFloat(prompt("Ingrese el número del que desea ver la tabla de multiplicar: "));

// 2. Validamos que la entrada sea un número válido
if (isNaN(numero)) {
    console.log("Error: Por favor, ingrese un número válido.");
} else {
    console.log(`\n--- Tabla de multiplicar del ${numero} ---`);
    
    // 3. Usamos un bucle for para generar los multiplicadores del 1 al 10
    for (let i = 1; i <= 10; i++) {
        let resultado = numero * i;
        console.log(`${numero} x ${i} = ${resultado}`);
    }
    
    console.log("----------------------------------");
}