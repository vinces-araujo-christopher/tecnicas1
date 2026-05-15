/**Pedir un número y mostrar su doble y triple.
 */

const prompt =require('prompt-sync')();

let a = parseInt(prompt("ingrese un numero "));
let doble = a * 2;
let triple = a * 3;

console.log("el doble es " + doble);

console.log("el triple es " + triple);

