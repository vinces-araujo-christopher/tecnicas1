/**Solicitar los lados de un rectángulo y calcular su área.
 */
const   prompt = require('prompt-sync')();

let base = parseInt(prompt("ingrese la base del recangulo "));
let altura= parseInt(prompt("ingrese la altura del rectangulo"))

let calcular_area_rectangulo=base*altura;

console.log("area del rectangulo"+calcular_area_rectangulo);

/**onvertir grados Celsius a Fahrenheit.
 */
const  prompt = require('prompt-sync')();

let grados_celcius =parseInt(prompt("ingrasr grados celcius"));
let conversion_Fahrenheit = (grados_celcius  * 9/5)+32;

