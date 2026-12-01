
const readline = require("readline-sync");



const conta = {
    titular: "Cosme Silva",
    saldo: 500,
    extrato: []
};


function consultarSaldo() {


    console.log("\nSaldo atual: R$ " + conta.saldo);

}


function depositar(valor) {


    if (valor <= 0) {


        console.log("Valor inválido!");


        return;
    }

    conta.saldo = conta.saldo + valor;


    conta.extrato.push({


        tipo: "Depósito",


        valor: valor

    });


    console.log("Depósito realizado com sucesso!");
}


function sacar(valor) {


    if (valor <= 0) {

        console.log("Valor inválido!");

        return;
    }


    if (valor > conta.saldo) {

        console.log("Saldo insuficiente!");

        return;
    }


    conta.saldo = conta.saldo - valor;


    conta.extrato.push({

        tipo: "Saque",

        valor: valor

    });


    console.log("Saque realizado com sucesso!");
}


function exibirExtrato() {


    console.log("\n===== EXTRATO =====");


    if (conta.extrato.length == 0) {

        console.log("Nenhuma movimentação encontrada.");

        return;
    }


    for (let i = 0; i < conta.extrato.length; i++) {


        console.log(
            conta.extrato[i].tipo +
            " - R$ " +
            conta.extrato[i].valor
        );

    }
}
// APLICATIVO PRINCIPAL DAQUI PRA FRENTE
// -----------------------------------------------------------------
// Variável que armazenará a opção escolhida.
// -----------------------------------------------------------------

let opcao;


do {
    // Exibe o menu principal.
    console.log("\n===================================");
    console.log(" CAIXA ELETRÔNICO ");
    console.log("===================================");
    console.log("1 - Consultar saldo");
    console.log("2 - Depositar");
    console.log("3 - Sacar");
    console.log("4 - Ver extrato");
    console.log("0 - Sair");


    opcao = Number(readline.question("Escolha uma opcao: "));


    switch (opcao) {

        case 1:
            consultarSaldo();
            break;


        case 2:

            let deposito = Number(readline.question("Digite o valor do deposito: "));
            depositar(deposito);
            break;


        case 3:

            let saque = Number(readline.question("Digite o valor do saque: "));
            sacar(saque);
            break;


        case 4:
            exibirExtrato();
            break;


        case 0:
            console.log("Programa encerrado.");
            break;


        default:
            console.log("Opção inválida!");
    }


} while (opcao !== 0);