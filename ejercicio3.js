// Ejercicio 3: Encuentra el primer número mayor a 10
// Tienes una lista de números [5, 8, 12, 20, 3]. Queremos encontrar el primer
// número de la lista que sea mayor a 10. Recuerda que el resultado debe ser
// únicamente el primer número que cumpla esta condición, no todos los
// números que lo hagan.

let valores = [5, 8, 12, 20, 3];
let mayor = valores.find(num => num > 10); //- find() busca el primer número que cumple la condición
//- num > 10 verifica si el número es mayor a 10.
console.log(mayor); // Debería imprimir: 12