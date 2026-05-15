/**
 *  Defina un usuario y contraseña si mulando los registros de una BD. Solicite al usuario
que por teclado ingrese un usuario y una contraseña. Presentar el usuario tiene Acceso
Concedido o Denegado.
 */


// Importamos y configuramos la librería que acabamos de instalar
const prompt = require('prompt-sync')();

// 1. Definiendo el usuario y contraseña usando 'let' (Simulando la BD)
let usuarioBD = "admin";
let passwordBD = "secreta123";

console.log("--- SISTEMA DE LOGIN ---");

// 2. Solicitamos los datos por teclado usando 'prompt'
let usuarioIngresado = prompt('Ingrese su usuario: ');
let passwordIngresada = prompt('Ingrese su contraseña: ', { echo: '*' }); // Opcional: oculta la contraseña con asteriscos

// 3. Verificamos si los datos coinciden con nuestra "Base de Datos"
if (usuarioIngresado === usuarioBD && passwordIngresada === passwordBD) {
  console.log('\n✅ Acceso Concedido');
} else {
  console.log('\n❌ Acceso Denegado');
}