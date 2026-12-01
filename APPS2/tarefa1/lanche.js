import readline from "readline-sync";
// ========================== CORES ANSI ==========================
const RESET = "\x1b[0m";
const NEGRITO = "\x1b[1m";
const VERMELHO = "\x1b[31m";
const VERDE = "\x1b[32m";
const AMARELO = "\x1b[33m";
const AZUL = "\x1b[34m";
const MAGENTA = "\x1b[35m";
const CIANO = "\x1b[36m";
const BRANCO = "\x1b[37m";
// ========================== CORES FUNDOS ==========================
const BG_PRETO = "\x1b[40m";
const BG_VERMELHO = "\x1b[41m";
const BG_VERDE = "\x1b[42m";
const BG_AMARELO = "\x1b[43m";
const BG_AZUL = "\x1b[44m";
const BG_MAGENTA = "\x1b[45m";
const BG_CIANO = "\x1b[46m";
const BG_BRANCO = "\x1b[47m";

const nome = readline.question("Digite seu nome: ");
console.log(`\x1b[32m Olá, ${nome}! Bem-vindo à lanchonete. \x1b[0m`);
console.log(`${BG_VERDE}${BRANCO}${NEGRITO} Olá, ${nome}! Bem-vindo à lanchonete.${RESET} `);



// Guarda a opção escolhida no menu.
let opcao

// O menu ficará repetindo até o usuário escolher sair.
do {

    console.log("\n========== LANCHONETE JAVASCRIPT DO SENAC LAVRAS ==========");
    console.log("1 - Mostrar Cardápio");
    console.log("2 - Adicionar Item");
    console.log("3 - Finalizar Pedido");
    console.log("0 - Sair");

 
   (opcao = readline.questionInt("Escolha uma opcao:"));

// Executa uma ação de acordo com a opção escolhida.
switch (opcao) {

}
}while (opcao != 0)
// ========================== DADOS DO PROGRAMA ==========================

// Vetor (array) que guarda todos os produtos da lanchonete.
// Cada produto é um objeto com id, nome e preço.
const cardapio = [
    { id: 1, nome: "X-Burguer", preco: 18.00 },
    { id: 2, nome: "X-Tudinho", preco: 20.00 },
    { id: 3, nome: "Batata Frita", preco: 12.00 },
    { id: 4, nome: "Refrigerante", preco: 7.00 }
];

// Valor fixo da taxa de entrega.
const taxaEntrega = 6.00;

// Objeto que guarda todas as informações do pedido do cliente.
const pedido = {
    itens: [],          // Vetor onde serão armazenados os itens escolhidos.
    tipoEntrega: "",     // Delivery ou retirada.
    subtotal: 0,        // Soma dos produtos.
    total: 0            // Valor final do pedido.
};

// ========================== FUNÇÕES ==========================

// Mostra todos os produtos do cardápio.
function exibirCardapio() {

    console.log("\n========== CARDÁPIO ==========");

    // Percorre o vetor cardápio mostrando cada item.
    for (let i = 0; i < cardapio.length; i++) {

        console.log(
            cardapio[i].id + " - " +
            cardapio[i].nome +
            " - R$ " +
            cardapio[i].preco.toFixed(2)
        );

    }

}

// Adiciona um produto ao pedido.
function adicionarItem(item, quantidade) {

    // O push adiciona um novo objeto dentro do vetor pedido.itens.
    pedido.itens.push({
        nome: item.nome,
        preco: item.preco,
        quantidade: quantidade
    });

    console.log("Item adicionado com sucesso!\n");

}

// Calcula o valor dos produtos escolhidos.
function calcularSubtotal() {

    // Sempre começa o cálculo do zero.
    pedido.subtotal = 0;

    // Percorre todos os itens do pedido.
    for (let i = 0; i < pedido.itens.length; i++) {

        // Multiplica preço pela quantidade e soma ao subtotal.
        pedido.subtotal += pedido.itens[i].preco * pedido.itens[i].quantidade;

    }

}

// Pergunta se o cliente deseja delivery ou retirada.
function perguntarTipoEntrega() {

    console.log("\n1 - Delivery");
    console.log("2 - Retirada");

    let opcao = readline.questionInt("Escolha: ");

    // Guarda a opção escolhida.
    if (opcao == 1) {

        pedido.tipoEntrega = "delivery";

    } else {

        pedido.tipoEntrega = "retirada";

    }

}

// Calcula o valor final do pedido.
function calcularTotal() {

    // Se for delivery, soma a taxa de entrega.
    if (pedido.tipoEntrega == "delivery") {

        pedido.total = pedido.subtotal + taxaEntrega;

    } else {

        // Se for retirada, paga apenas pelos produtos.
        pedido.total = pedido.subtotal;

    }

}

function exibirResumoPedido() {
    console.log("\n========== RESUMO DO PEDIDO ==========");
    // Mostra todos os itens comprados.
    for (let i = 0; i < pedido.itens.length; i++) {

        console.log(
            pedido.itens[i].nome +
            " | Quantidade: " +
            pedido.itens[i].quantidade +
            " | Total: R$ " +
            (pedido.itens[i].preco * pedido.itens[i].quantidade).toFixed(2)
        );

    }
    console.log("——————————————————————————————");
    // Mostra o subtotal dos produtos.
    console.log("Subtotal: R$ " + pedido.subtotal.toFixed(2));
    // Verifica se existe taxa de entrega.
    if (pedido.tipoEntrega == "delivery") {
        console.log("Taxa de entrega: R$ " + taxaEntrega.toFixed(2));
    } else {
        console.log("Taxa de entrega: R$ 0,00");
    }
    // Mostra o valor final.
    console.log("Total a pagar: R$ " + pedido.total.toFixed(2));
}

const cardapio = [
    { id: 1, nome: "X-Burguer", preco: 18.00 },
    { id: 2, nome: "X-Salada", preco: 20.00 },
    { id: 3, nome: "Batata Frita", preco: 12.00 },
    { id: 4, nome: "Refrigerante", preco: 7.00 }
];

const taxaEntrega = 6.00;

const pedido = {
    itens: [], // itens escolhidos, cada um com nome, preco e quantidade
    tipoEntrega: "", // "delivery" ou "retirada"
    total: 0
};