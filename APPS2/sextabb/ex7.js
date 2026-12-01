const produtos =
    [{ nome: "Mochila", preco: 89 },
    { nome: "Caneta", preco: 3 },
    { nome: "Livro", preco: 45 }
    ];
const resultado = produtos.find (produtos => produtos.nome==="caneta");
console.log(resultado);