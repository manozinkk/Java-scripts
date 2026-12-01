const leia = require('prompt-sync')();

const base = Number(leia('Digite a base do retângulo: '));
const altura = Number(leia('Digite a altura do retângulo: '));

const area = base * altura;
console.log(`A área do retângulo é: ${area}`);


