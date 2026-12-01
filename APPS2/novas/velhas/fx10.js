const leia = require('prompt-sync')();

const salario = Number(leia('Digite o salário do funcionário: '));

let reajuste;
if (salario <= 1000.0) {
  reajuste = salario * 0.15; // 15%
} else {
  reajuste = salario * 0.10; // 10%
}

const novoSalario = salario + reajuste;

console.log(`Novo salário: R$ ${novoSalario.toFixed(2)}`);

