const leia = require('prompt-sync')();

const nota1 = Number(leia('Digite a primeira nota: '));
const nota2 = Number(leia('Digite a segunda nota: '));

const media = (nota1 + nota2) / 2;

if (media >= 6) {
  console.log(`Média: ${media.toFixed(2)}. Aprovado`);
} else {
  console.log(`Média: ${media.toFixed(2)}. Reprovado`);
}

