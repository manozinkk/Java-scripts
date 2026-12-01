const cardapio = [
    {
        nome: "X-Burguer",
        preco: 18.50
    },
    {
        nome: "Batata Frita",
        preco: 12.00
    },
    {
        nome: "Refrigerante",
        preco: 7.50
    }
];
 
// Cor ANSI (verde)
console.log("\x1b[32m=== CARDÁPIO DA LANCHONETE ===\x1b[0m");
 
for (let i = 0; i < cardapio.length; i++) {
    console.log(`${i + 1}. ${cardapio[i].nome} - R$ ${cardapio[i].preco.toFixed(2)}`);
}