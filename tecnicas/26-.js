/**
 * Función recursiva para factorial
 */

function factorial(numero) {

    if (numero === 0 || numero === 1) {
        return 1;
    }

    return numero * factorial(numero - 1);
}

let resultado = factorial(5);

console.log("El factorial es: " + resultado);