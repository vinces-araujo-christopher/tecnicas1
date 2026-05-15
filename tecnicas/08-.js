/**Calcular el promedio de 3 notas.
 */
const prompt=require("prompt-sync")();

let  nota1=parseFloat(prompt("ingrese una nota"))
let nota2=parseFloat(prompt("ingrese una nota"))
let nota3=parseFloat(prompt("ingrese una nota"))

if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
    console.log("ingrese numeros");

}else{
    let promedio=((nota1+nota2+nota3)/3);
    console.log("el promedio es: "+promedio);
}
