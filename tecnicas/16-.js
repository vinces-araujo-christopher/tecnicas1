/**
 * Calcular el mayor de 3 números.
 */

const prompt=require("prompt-sync")();

let num1 =parseFloat(prompt("ingrese un numero"));
let num2 =parseFloat(prompt("ingrese un numero"));
let num3 = parseFloat(prompt("ingrese un numero"));

if ((isNaN(num1)) ||(isNaN(num2))|| (isNaN(num3))){
    console.log("ingrese un numeros valido");

}else{
    let mayor = num1;
    
    if (num2 > mayor) {
        mayor = num2;
    }
    if (num3 > mayor) {
        mayor = num3;
    }
    console.log(`El número mayor es: ${mayor}`);
}



