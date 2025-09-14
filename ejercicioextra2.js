// ● Calcula el total de ventas de productos seleccionados
// Supón que tienes una lista de productos con sus precios en formato de
// objeto:
// const products = [
//  { name: 'Laptop', price: 1000 },
//  { name: 'Mouse', price: 25 },
//  { name: 'Teclado', price: 50 },
//  { name: 'Monitor', price: 200 },
//  { name: 'Audífonos', price: 75 }
// ];
// Queremos:
// o Seleccionar los productos cuyo precio sea mayor o igual a 50.
// o Obtener solo los nombres de esos productos.
// o Calcular el precio total sumando los precios de los productos
// seleccionados.
// o Imprime el total y los nombres de los productos seleccionados en la
// consola

const products = [
  { name: 'Laptop', price: 1000 },
  { name: 'Mouse', price: 25 },
  { name: 'Teclado', price: 50 },
  { name: 'Monitor', price: 200 },
  { name: 'Audífonos', price: 75 }
];

// 1. Filtrar productos con precio ≥ 50
let seleccionados = products.filter(p => p.price >= 50);

// 2. Obtener solo los nombres
let nombres = seleccionados.map(p => p.name);

// 3. Calcular el total de precios
let total = seleccionados.reduce((sum, p) => sum + p.price, 0);

// 4. Mostrar resultados
console.log("Productos seleccionados:", nombres);
console.log("Total de ventas:", total);// Debería imprimir: 1325

//- filter() selecciona los productos que cumplen la condición.
//- p.price >= 50 verifica si el precio es mayor o igual a 50.
//- map() extrae los nombres
//- reduce() suma los precios de los productos seleccionados, comenzando desde 0. suma los precios.
//- sum + p.price añade el precio actual al total acumulado.