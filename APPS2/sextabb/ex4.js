const notas = [4, 7, 5, 9, 3, 8, 2];
const aprovados = notas.filter(function(nota) {
 return nota <= 6;
});
console.log(aprovados)
console.log ("REPROVADOS")