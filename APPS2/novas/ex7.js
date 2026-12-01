
const prompt = require("prompt-sync")();

let contador = 0;

while (true) {
  const valor = Number(prompt("Digite um número (0 para parar): "));

  if (valor === 0) break;
  contador++;
}

console.log(contador);


