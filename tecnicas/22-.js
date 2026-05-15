/**
 * Solicitar ingresar al usuario un valor numérico (este será la longitud de un arreglo),
posterior solicitar al usuario que ingrese la cantidad de valores dentro del arreglo.
Contar y presentar cuántos números positivos ingresa el usuario.
 */
const prompt = require("prompt-sync")();

// 1. Solicitamos la longitud del arreglo
let longitud = parseInt(prompt("Ingrese la longitud del arreglo (cuántos números va a ingresar): "));

// Validamos que la longitud sea un número válido y mayor a cero
if (isNaN(longitud) || longitud <= 0) {
    console.log("Error: La longitud debe ser un número entero mayor a 0.");
} else {
    // 2. Creamos un arreglo vacío y un contador para los positivos
    let numeros = [];
    let contadorPositivos = 0;

    console.log(`\n--- Ingrese los ${longitud} valores ---`);

    // 3. Usamos un ciclo for para pedir los valores uno por uno
    for (let i = 0; i < longitud; i++) {
        let valor = parseFloat(prompt(`Ingrese el valor #${i + 1}: `));
        
        // Verificamos que el usuario no escriba letras
        if (isNaN(valor)) {
            console.log("Valor inválido. Se registrará como 0 por defecto.");
            valor = 0;
        }

        // Guardamos el valor en el arreglo
        numeros.push(valor);

        // 4. Verificamos si es positivo para contarlo (mayor que 0)
        if (valor > 0) {
            contadorPositivos++;
        }
    }

    // 5. Presentamos los resultados
    console.log("\n--- Resultados ---");
    console.log(`Arreglo completo: [${numeros.join(", ")}]`);
    console.log(`Cantidad de números positivos ingresados: ${contadorPositivos}`);
}