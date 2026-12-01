const leia = require('prompt-sync')();

const n1 = Number(leia('Digite o primeiro número: '));
const n2 = Number(leia('Digite o segundo número: '));
const n3 = Number(leia('Digite o terceiro número: '));

let maior = n1;
if (n2 > maior) maior = n2;
if (n3 > maior) maior = n3;

console.log(`O maior número é: ${maior}`);

