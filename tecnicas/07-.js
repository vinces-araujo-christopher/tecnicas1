/**Comparar dos números y mostrar cuál es mayor.
  */
 const prompt = require("prompt-sync")();

let num1 = parseInt(prompt("Ingrese un número: "));
let num2 = parseInt(prompt("Ingrese otro número: "));

if (isNaN(num1) || isNaN(num2)) {

    console.log("Ingrese números válidos");
} else {

    if (num1 > num2) {

        console.log("El num1 es mayor que el num2");

    } else if (num2 > num1) {

        console.log("El num2 es mayor que el num1");

    } else {

        console.log("El num1 y el num2 son iguales");

    }

}