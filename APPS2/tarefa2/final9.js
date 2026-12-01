function exibirSaldo(saldo) {
    console.log("\x1b[36m=== Consulta de Saldo ===\x1b[0m"); //
    console.log(`Seu saldo é: R$ ${saldo}`);
};
 
let saldo = 1.621;
 
exibirSaldo(saldo);