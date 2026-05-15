/**Pedir edad y mostrar si es mayor de edad.
 */

const prompt = require('prompt-sync')();

let edad = parseInt(prompt("ingrese su edad "));

if (isNaN(edad)) {
    console.log("ingrese un numero ");
}

 else if (edad >= 18) {
    console.log("es mayor de edad");
} else {
    console.log("es menor de edad");
}