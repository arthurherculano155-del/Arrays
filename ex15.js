import prompt from "prompt-sync";
let ler = prompt();

console.log("\nInsira a quantidade de nomes que deseja:");
let quant = Number(ler());
let nomes = [];

for(let i = 0; i < quant; i++){
    console.log(`Insira o nome ${i + 1}`);
    let nome = ler();

    nomes.push(nome);
}

console.log("\nOs nomes que começam com L ou H são:\n");

for(let item of nomes){
    if((item.length > 0) && (item[0].toLowerCase() === "l" || item[0].toLowerCase() === "h")){
        console.log(item)
    }
}