const leia = require('prompt-sync')();

let nome;
let idade;

nome = leia('Digite seu nome: ');
idade = Number(leia('Digite sua idade: '));

const soma = idade + idade;
console.log(`Olá ${nome}! Você tem ${idade} anos. `);

