let saldo = 800;
let valorSaque = 500;

console.log("\x1b[36m=== Verificação de Saque ===\x1b[0m"); 

if (valorSaque > saldo) {
    console.log("Saldo insuficiente.");
} else {
    console.log("Saque autorizado.");
};