const leia = require('prompt-sync')();

const idade = Number(leia('Digite a idade: '));

if (idade >= 18) {
  console.log('Maior de idade');
} else {
  console.log('Menor de idade');
}

