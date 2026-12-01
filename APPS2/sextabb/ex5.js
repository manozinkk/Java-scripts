const precos = [20, 50, 100, 80];
const comdesconto = precos.map (function (p){
    return p * 1.15; 
});
console.log (comdesconto); 