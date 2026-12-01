const leia = require('prompt-sync')();

const n1 = Number(leia('Digite o primeiro número inteiro: '));
const n2 = Number(leia('Digite o segundo número inteiro: '));

const soma = n1 + n2;
console.log(`Soma: ${soma}`);

