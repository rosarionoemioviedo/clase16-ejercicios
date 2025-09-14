// Ejercicio 6: Agrega un prefijo y un sufijo a cada palabra
// Supongamos que tienes una lista de palabras ['hola', 'mundo', 'javascript'].
// Queremos transformarlas para que cada palabra tenga un prefijo "¡" y un
// sufijo "!". Por ejemplo, la palabra "hola" se debería convertir en "¡hola!".

let palabras = ['hola', 'mundo', 'javascript'];
let decoradas = palabras.map(palabra => `¡${palabra}!`);
console.log(decoradas); // Debería imprimir: ['¡hola!', '¡mundo!', '¡javascript!']
//- map() recorre cada palabra y devuelve una nueva transformada.
//- `¡${palabra}!` usa template literals para agregar el prefijo y sufijo.
