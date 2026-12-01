import readline from "readline-sync";
// ==================== CORES ANSI ====================
const RESET = "\x1b[0m";
const NEGRITO = "\x1b[1m";
const VERMELHO = "\x1b[31m";
const VERDE = "\x1b[32m";
const AMARELO = "\x1b[33m";
const AZUL = "\x1b[34m";
const MAGENTA = "\x1b[35m";
const CIANO = "\x1b[36m";
const BRANCO = "\x1b[37m";
// ==================== CORES FUNDOS ====================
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