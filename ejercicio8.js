// Ejercicio 8: Busca un nombre específico
// Tienes una lista de nombres ['Carlos', 'Daniel', 'Laura', 'Ana']. Queremos
// saber si el nombre 'Laura' está presente en la lista y, si lo está, deberías
// devolverlo.

let lista = ['Carlos', 'Daniel', 'Laura', 'Ana'];
let encontrado = lista.find(nombre => nombre === 'Laura');
console.log(encontrado); // Debería imprimir: 'Laura'
//- find() busca el primer elemento que cumple la condición.
//- nombre === 'Laura' verifica si el nombre es exactamente 'Laura'.