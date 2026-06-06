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

console.log("\nVocê digitou os nomes:\n");

for(let item of nomes){
    console.log(item)
}