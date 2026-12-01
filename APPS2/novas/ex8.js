
const prompt = require("prompt-sync")();

let pares = 0;
let impares = 0;

for (let i = 1; i <= 10; i++) {
  const n = Number(prompt(`Digite o ${i}º número: `));

  if (n % 2 === 0) {
    pares++;
  } else {
    impares++;
  }
}

console.log(pares);
console.log(impares);


