// Criando o objeto
let funcionario = {
    nome: "Carlos",
    cargo: "Desenvolvedor",
    salario: 4500
};

// 1) Converter o objeto para uma String JSON
let funcionarioJSON = JSON.stringify(funcionario);

// 2) Exibir o resultado no console
console.log(funcionarioJSON);

// 3) Verificar o tipo da variável
console.log(typeof funcionarioJSON);

// 4) Converter novamente para um objeto
let funcionarioObjeto = JSON.parse(funcionarioJSON);

// 5) Exibir o nome e o cargo do funcionário
console.log("Nome:", funcionarioObjeto.nome);
console.log("Cargo:", funcionarioObjeto.cargo);

// 6) Mostrar também chaves e valores (compatível com json7.js)
let chaves = Object.keys(funcionarioObjeto);
console.log("Chaves:", chaves);

let valores = Object.values(funcionarioObjeto);
console.log("Valores:", valores);

let entradas = Object.entries(funcionarioObjeto);
console.log("Entradas:", entradas);

// 7) Verificar o tipo após a conversão
console.log("Tipo após parse:", typeof funcionarioObjeto);

