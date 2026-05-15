/**
 * Crear función para calcular promedio
 */

function calcularPromedio(num1, num2, num3) {

    let promedio = (num1 + num2 + num3) / 3;

    return promedio;
}

let resultado = calcularPromedio(8, 9, 10);

console.log("El promedio es: " + resultado);