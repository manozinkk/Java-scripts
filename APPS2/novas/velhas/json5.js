const alunos = [
    {
        nome: "joao",
        idade: 15
    },

    {
        nome: "Pedro",
        idade: 18
    },

    {
        nome: "maria",
        idade: 17
    }
    {
        nome: "lucas",
        idade: 19
    }

];

let quantidade = 0;

for (const aluno of alunos) {

    if (aluno.idade >= 18) {

        quantidade++;

    }

}

console.log("Quantidade:", quantidade);