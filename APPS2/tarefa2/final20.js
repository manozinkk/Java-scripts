let pedido = ["X-Burguer", "Refrigerante"];

console.log("\x1b[36m=== Verificação do Pedido ===\x1b[0m"); 

if (pedido.length === 0) {
    console.log("Pedido vazio, adicione um item.");
} else {
    console.log("Pedido pronto para finalizar.");
};