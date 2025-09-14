// Encuentra los nombres más cortos y transforma su formato
// Tienes una lista de nombres de personas: ['Lucía', 'Ana', 'María', 'Luis', 'José',
// 'Pablo']. Queremos realizar varias tareas con esta lista:
// o Primero, filtra los nombres que tengan menos de 5 letras.
// o Luego, transforma los nombres resultantes para que estén en
// mayúsculas.
// o Finalmente, construye una frase que diga: "Los nombres
// seleccionados son: [nombres]", donde [nombres] sea la lista resultante
// unida por comas.
// Al final, imprime la frase en la consola.

let nombres = ['Lucía', 'Ana', 'María', 'Luis', 'José', 'Pablo'];

// 1. Filtrar nombres con menos de 5 letras
let cortos = nombres.filter(nombre => nombre.length < 5);

// 2. Convertirlos a mayúsculas
let enMayus = cortos.map(nombre => nombre.toUpperCase());// map() recorre cada nombre y devuelve uno nuevo transformado.
//- nombre.toUpperCase() convierte el nombre a mayúsculas.

// 3. Construir la frase final
let frase = `Los nombres seleccionados son: ${enMayus.join(", ")}`;

console.log(frase); // Debería imprimir: "Los nombres seleccionados son: ANA, LUIS, JOSÉ"
//- filter() selecciona solo los que cumplen la condición.en este caso los nombres cortos.
//- nombre.length < 5 verifica si el nombre tiene menos de 5 letras.