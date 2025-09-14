// Ejercicio 2: Filtra los números pares de una lista
// Tienes una lista con varios números: [1, 2, 3, 4, 5, 6]. Queremos separar y
// guardar únicamente los números pares en una nueva lista. Los números
// pares son aquellos que se pueden dividir entre 2 sin dejar residuo. Una vez
// que hayas creado la nueva lista, muéstrala en la consola.

let lista = [1, 2, 3, 4, 5, 6];
 let pares = lista.filter(num => num % 2 === 0); -// filter() selecciona solo los que cumplen la condición.
//- num % 2 === 0 verifica si el número es par (residuo 0 al dividir por 2).
console.log(pares); // Debería imprimir: [2, 4, 6]