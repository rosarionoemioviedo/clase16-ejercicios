// Encuentra la película más corta y analiza los títulos largos
// Supón que tienes una lista de películas con su duración en minutos:
// const movies = [
//  { title: 'El Señor de los Anillos', duration: 200 },
//  { title: 'Inception', duration: 148 },
//  { title: 'Matrix', duration: 136 },
//  { title: 'Toy Story', duration: 81 },
//  { title: 'Coco', duration: 105 }
// ];
// Queremos:
// o Encontrar la película más corta en duración.
// o De las películas restantes, quedarnos con aquellas cuyo título tenga
// más de 10 caracteres.
// o Crear una lista de los títulos largos en minúsculas.
// o Imprime en la consola:
// o El título de la película más corta.
// o La lista de títulos largos en minúsculas.

const movies = [
  { title: 'El Señor de los Anillos', duration: 200 },
  { title: 'Inception', duration: 148 },
  { title: 'Matrix', duration: 136 },
  { title: 'Toy Story', duration: 81 },
  { title: 'Coco', duration: 105 }
];

// 1. Encontrar la película más corta
let masCorta = movies.reduce((min, movie) => movie.duration < min.duration ? movie : min);

// 2. Filtrar títulos largos (más de 10 caracteres, excluyendo la más corta)
let largos = movies
  .filter(movie => movie.title.length > 10 && movie.title !== masCorta.title)
  .map(movie => movie.title.toLowerCase());

// 3. Mostrar resultados
console.log("Película más corta:", masCorta.title);
console.log("Títulos largos en minúsculas:", largos);
// Debería imprimir:
// Película más corta: Toy Story
// Títulos largos en minúsculas: [ 'el señor de los anillos' ]

//- reduce() compara duraciones y guarda la más corta.
//- filter() selecciona solo los títulos con más de 10 caracteres y que no sean la más corta.
//- map() convierte los títulos seleccionados a minúsculas.
//- movie.duration < min.duration ? movie : min es una expresión condicional que devuelve la película con menor duración.