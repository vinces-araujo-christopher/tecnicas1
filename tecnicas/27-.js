/**
 * Sistema completo - Calculadora
 */

// Importación de la librería para capturar datos en Node.js
const prompt = require("prompt-sync")({ sigint: true });

/* --- FUNCIONES --- */

const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;

function dividir(a, b) {
    if (b === 0) {
        return "Error: No se puede dividir para 0";
    }
    return a / b;
}

/* --- LÓGICA PRINCIPAL --- */

let opcion;

do {
    console.log("\n--- CALCULADORA ---");
    console.log("1. Sumar");
    console.log("2. Restar");
    console.log("3. Multiplicar");
    console.log("4. Dividir");
    console.log("5. Salir");

    opcion = parseInt(prompt("Seleccione una opción: "));

    // Validar si la opción es de cálculo
    if (opcion >= 1 && opcion <= 4) {
        let num1 = parseFloat(prompt("Ingrese el primer número: "));
        let num2 = parseFloat(prompt("Ingrese el segundo número: "));

        // Validación de entradas numéricas
        if (isNaN(num1) || isNaN(num2)) {
            console.log("Error: Ingrese números válidos.");
        } else {
            let resultado;
            switch (opcion) {
                case 1:
                    resultado = sumar(num1, num2);
                    break;
                case 2:
                    resultado = restar(num1, num2);
                    break;
                case 3:
                    resultado = multiplicar(num1, num2);
                    break;
                case 4:
                    resultado = dividir(num1, num2);
                    break;
            }
            console.log(`\n>>> Resultado: ${resultado}`);
        }

    } else if (opcion === 5) {
        console.log("Saliendo del programa...");
    } else {
        console.log("Opción inválida, intente de nuevo.");
    }

} while (opcion !== 5);