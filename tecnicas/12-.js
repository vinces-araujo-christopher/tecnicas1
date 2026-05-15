/**
 * Solicite al usuario su edad, valide que la edad sea un número positivo y muestre la
categoría a la que pertenece. (Niño 0 a 12 años, Joven 13 a 17, Adulto 18 en adelante)
 */
const prompt = require('prompt-sync')();

let edad = parseInt(prompt("Ingrese su edad: "))
;if (edad < 0) {    console.log("La edad debe ser un número positivo");

} else if (edad >= 0 && edad <= 12) 
    {    console.log("Categoría: Niño");

    } else if (edad >= 13 && edad <= 17)
        
         {    console.log("Categoría: Joven");

         } else {   
            console.log("Categoría: Adulto");}
            