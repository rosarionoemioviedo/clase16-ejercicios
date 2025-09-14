// Ejercicio 4: Calcula la suma total de los números
// Dada una lista de números [1, 2, 3, 4], necesitamos calcular el resultado de
// sumarlos todos juntos. Es decir, deberías obtener 1 + 2 + 3 + 4. Al finalizar,
// imprime el total en la consola.

let suma = [1, 2, 3, 4].reduce((total, num) => total + num, 0);
console.log(suma); // Debería imprimir: 10
//- reduce() acumula un valor (total) aplicando la función a cada elemento (num).
//- total + num suma el número actual al total acumulado.
//- 0 es el valor inicial del total.