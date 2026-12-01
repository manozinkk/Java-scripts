let cardapio = [
    { nome: "X-Burguer", preco: 22.90 },
    { nome: "Pizza Calabresa", preco: 45.00 },
    { nome: "Pastel", preco: 10.50 },
    { nome: "Refrigerante", preco: 7.00 },
    { nome: "Sorvete", preco: 12.00 }
];
 
let total = 0;
 
console.log("\x1b[32m=== Valor Total do Cardápio ===\x1b[0m");
 
for (let i = 0; i < cardapio.length; i++) {
    total += cardapio[i].preco;
}
 
console.log(`Total do cardápio: R$ ${total.toFixed(2)}`);