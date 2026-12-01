const readline = require("readline-sync");
// Função responsável por exibir o menu.
// ——————————————————————————————————————
function menu() {

    console.log("\n====================================");
    console.log("       CALCULADORA");
    console.log("====================================");
    console.log("1 - Somar");
    console.log("2 - Subtrair");
    console.log("3 - Multiplicar");
    console.log("4 - Dividir");
    console.log("5 - Sair");
    console.log("====================================");

}
menu();


function somar(A, B) {
    console.log("funcao somar");
    let soma = A + B;
    console.log(`o resultado da soma e: ${soma}`);
}

function subtrair(A, B) {
    console.log("funcao subtrair");
    let resultado = A - B;
    console.log(`o resultado da subtracao e: ${resultado}`);
}

function multiplicar(A, B) {
    console.log("funcao multiplicar");
    let resultado = A * B;
    console.log(`o resultado da multiplicacao e: ${resultado}`);
}

function dividir(A, B) {
    console.log("funcao dividir");
    let resultado = A / B;
    console.log(`o resultado da divisao e: ${resultado}`);
}


// APLICATIVO PRINCIPAL
// ****************************
let opcao;


do {
    menu(); // chama a função menu
    opcao = readline.questionInt("Escolha uma opção: ");
    // Caso o usuário escolha sair, encerra o programa
    if (opcao == 5) {
        console.log("\nPrograma encerrado.");
        break;
    }
    // Solicita os dois números apenas se a opção for válida
    if (opcao >= 1 && opcao <= 4) {
        const numero1 = Number(readline.question("Digite o primeiro número: "));
        const numero2 = Number(readline.question("Digite o segundo número: "));
        // Executa a operação escolhida
        switch (opcao) {
            case 1:
                somar(numero1, numero2);
                break;
            case 2:
                subtrair(numero1, numero2);
                break;
            case 3:
                multiplicar(numero1, numero2);
                break;
            case 4:
                dividir(numero1, numero2);
                break;
        }
    } else {
        console.log("Opção inválida.");
    }
} while (true)

