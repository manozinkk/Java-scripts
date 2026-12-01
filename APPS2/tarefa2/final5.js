function calcularSaldoFinal(saldo, valor){
    return saldo + valor
};

let saldoFinal = calcularSaldoFinal (1500, 1200)
console.log ("\x1b[32m saldo atualizado com sucesso\x1b[0m");
console.log (` saldo final R$ ${saldoFinal}`);
