function  calcularPrecoComTaxa (preco, taxa){
    return preco + taxa
}

let precocomtaxa = calcularPrecoComTaxa (17,99, 21,99)

//cor
console.log ("\x1b[32m ENTREGA $$:\x1b[0m");
console.log (`valor da sua entrega R$ ${precocomtaxa}`);

