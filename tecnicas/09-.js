/**
 * Determinar si un número es par o impar.
 */

const prompt= require('prompt-sync')();

let  numero= parseInt ( prompt("ingrese un numero"));

if (numero % 2===0){
console.log("el numero es par");
}else{
    console.log("el numero es impar")
}