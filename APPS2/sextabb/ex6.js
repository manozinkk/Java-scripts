const notas = [7, 8, 6, 10, 5];
const temMaior = notas.some(function(notas) {
 return notas >= 10;
});
console.log(temMaior); // true