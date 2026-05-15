/**
 * Definir un número. Solicitar al usuario que inserte un número hasta adivinar número
(con intentos limitados). Brindar pistas de que tan cerca está el número, si el usuario se
ha pasado o si está antes del valor.
 */

// El truco mágico para habilitar prompt de forma síncrona en Node
const prompt = require("prompt-sync")();

// Definimos nuestras variables usando 'let'
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentosMaximos = 7;
let intentosRealizados = 0;
let adivinado = false;

console.log("=========================================");
console.log("¡Bienvenido al juego de Adivina el Número!");
console.log(`He pensado un número entre 1 y 100. Tienes ${intentosMaximos} intentos.`);
console.log("=========================================\n");

// Bucle que se repite hasta adivinar o agotar intentos
while (intentosRealizados < intentosMaximos) {
    
    // Ahora podemos usar prompt() tal como lo haríamos en la web
    let entrada = prompt(`Intento ${intentosRealizados + 1} de ${intentosMaximos}. Ingresa un número: `);
    
    // Convertimos a número entero
    let adivinanza = parseInt(entrada);

    // Validamos que sea un número válido
    if (isNaN(adivinanza)) {
        console.log("⚠️  Error: Por favor, ingresa un número entero válido.\n");
        continue;
    }

    intentosRealizados++;

    // Condición de victoria
    if (adivinanza === numeroSecreto) {
        console.log(`\n🎉 ¡Felicidades! Adivinaste el número ${numeroSecreto} en ${intentosRealizados} intentos.`);
        adivinado = true;
        break; 
    }

    // Construcción de las pistas
    let mensajePista = "";

    if (adivinanza > numeroSecreto) {
        mensajePista += "🔻 Te has pasado (el número es MENOR). ";
    } else {
        mensajePista += "🔺 Estás antes del valor (el número es MAYOR). ";
    }

    // Calculamos qué tan cerca está
    let diferencia = Math.abs(numeroSecreto - adivinanza);
    
    if (diferencia <= 5) {
        mensajePista += "🔥 ¡Estás hirviendo! (A 5 números o menos).";
    } else if (diferencia <= 15) {
        mensajePista += "☀️ Estás tibio. ¡Acércate un poco más!";
    } else {
        mensajePista += "❄️ Estás frío. Te encuentras bastante lejos.";
    }

    // Mostramos la pista en la consola
    console.log(mensajePista + "\n");
}

// Mensaje de derrota
if (!adivinado) {
    console.log(`\n😢 ¡Se agotaron los intentos! El número secreto era el ${numeroSecreto}.`);
}