let extrato = [
    { tipo: "Depósito", valor: 500.00 },
    { tipo: "Saque", valor: 150.00 },
    { tipo: "Transferência", valor: 200.00 },
    { tipo: "Pagamento", valor: 80.50 }
];

console.log("\x1b[34m=== Extrato Bancário ===\x1b[0m"); 

for (let i = 0; i < extrato.length; i++) {
    console.log(`Tipo: ${extrato[i].tipo} | Valor: R$ ${extrato[i].valor.toFixed(2)}`);
}