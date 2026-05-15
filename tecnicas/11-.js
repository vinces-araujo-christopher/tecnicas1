/**
 * 
 */
const prompt = require('prompt-sync')();
let compra = parseFloat(prompt("Ingrese el monto de la compra: "));

let descuento = 0;let total = 0;if (compra < 100) {    descuento = 0;

} else if (compra > 100 && compra < 150)
     {    descuento = compra * 0.10;

     } else if (compra > 150) 
        
        {    descuento = compra * 0.15;}
        total = compra - descuento;
        console.log("Descuento: $" + descuento);
        console.log("Total a pagar: $" + total);