let cardapio = [
    "X-Burguer",
    "Pizza Calabresa",
    "Pastel",
    "Refrigerante",
    "Sorvete"
];
 
console.log("\x1b[42m=== Itens do Cardápio ===\x1b[0m"); 
 
for (let i = 0; i < cardapio.length; i++) {
    console.log(cardapio[i]);
}
function exibirItemCardapio(nome, preco) {
    console.log("\x1b[35m=== Item do Cardápio ===\x1b[0m"); 
    console.log("\x1b[35m=== X-Burquer = 22.90 Somente hj no Burguer King ===\x1b[0m"); 
    console.log(`Nome: ${nome}`);
    console.log(`Preço: R$ ${preco.toFixed(2)}`);
}
 
let nome = "X-Burguer";
let preco = 22.90;
 
exibirItemCardapio(nome, preco);