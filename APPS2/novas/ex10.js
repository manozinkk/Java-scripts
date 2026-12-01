const leia = require('prompt-sync')();

// segredo é um número aleatório entre 1 e 100
let segredo = Math.floor(Math.random() * 100) + 1;

let chute = 0;
let tentativas = 0;

//
while ((chute != segredo) && (tentativas < 3)) {

   
    chute = Number(leia("Digite um número entre 1 e 100: "));
    tentativas++; //

    if (chute < segredo) {
        console.log("O número é maior");
    } else if (chute > segredo) {
        console.log("O número é menor");
    }
}


if (chute == segredo) {
    console.log(`Parabéns! Você acertou o número ${segredo} em ${tentativas} tentativas.`);
} else {
    console.log(`Suas tentativas acabaram! O número secreto era ${segredo}.`);
}