/**convertir grados Celsius a Fahrenheit.
 */
const  prompt = require('prompt-sync')();

let grados_celcius =parseInt(prompt("ingrasr grados celcius"));
let conversion_Fahrenheit = (grados_celcius  * 9/5)+32;

console.log("resultado"+conversion_Fahrenheit);