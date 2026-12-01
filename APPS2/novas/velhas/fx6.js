const leia = require('prompt-sync')();

const numero = parseInt(leia('Digite um número inteiro: '), 10);

if (numero % 2 === 0) {
  console.log('O número é par');
} else {
  console.log('O número é ímpar');
}

