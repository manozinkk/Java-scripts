const conta = {
    titular: "Caio",
    saldo: 500,
    extrato: []
};
 
// Adicionando uma movimentação ao extrato
conta.extrato.push({
    tipo: "deposito",
    valor: 100,
    data: "05/07/2026"
});
 
// Cor (verde)
console.log("\x1b[32mMovimentação adicionada com sucesso!\x1b[0m");
console.log(conta.extrato);