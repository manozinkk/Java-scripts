
const prompt = require("prompt-sync")();

const num = Number(prompt("Digite um número: "));

for (let i = 1; i <= 10; i++) {
  const resultado = num * i;
  console.log(`${num}x${i}=${resultado}`);
}



