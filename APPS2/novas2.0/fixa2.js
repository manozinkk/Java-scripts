const alunos = [
    {
        nome: "lucas",
        idade: 15,
        cpf: "111.111.111-11",
        cidade: "curitiba",
        estado: "PR"
    },
    {
        nome: "fernanda",
        idade: 17,
        cpf: "222.222.222-22",
        cidade: "recife",
        estado: "PE"
    },
    {
        nome: "rafael",
        idade: 16,
        cpf: "333.333.333-33",
        cidade: "curitiba",
        estado: "PR"
    },
    {
        nome: "camila",
        idade: 18,
        cpf: "444.444.444-44",
        cidade: "salvador",
        estado: "BA"
    }
]
const resultado = alunos.find (aluno=>aluno.nome==="fernanda");

console.log (resultado);

console.log(typeof resultado);
