let valores = [5, 42, 17, 88, 31, 64];
// 
//
let maior = valores[0];
//
for (let i = 1; i < valores.length; i++) {
    if (valores[i] > maior) {
        maior = valores[i];
    }
}
console.log("maior: " + maior);