/**
 * Función que determina si un número es primo
 */

function esPrimo(numero) {

    if (numero <= 1) {
        return false;
    }

    for (let i = 2; i < numero; i++) {

        if (numero % i === 0) {
            return false;
        }

    }

    return true;
}

let resultado = esPrimo(7);

if (resultado) {
    console.log("El número es primo");
} else {
    console.log("El número no es primo");
}