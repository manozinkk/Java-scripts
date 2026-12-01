let tipoEntrega = "delivery";

console.log("\x1b[35m=== Tipo de Entrega ===\x1b[0m"); 

if (tipoEntrega === "delivery") {
    console.log("Taxa de entrega será cobrada.");
} else if (tipoEntrega === "retirada") {
    console.log("Sem taxa de entrega.");
}