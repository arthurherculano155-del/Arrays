import prompt from "prompt-sync";
let ler = prompt();

console.log("Insira o tipo de ingresso");
let nome = ler();

console.log("\nInsira a quantidade de ingressos");
let quant = Number(ler());

let total = [];

for(let i = 0; i < quant; i++){
    total[i] = `${nome}_${i + 1}`
}

console.log(`\nOs ingressos gerados foram:\n`);

for(let item of total){
    console.log(item)
}