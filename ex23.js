import prompt from "prompt-sync";
let ler = prompt();

let o = 1;
let soma = 0;
let array = [];

console.log("Insira o nome da instituição:");
let nome = ler();

 let doacao = 0;

while(doacao != -1){
    console.log(`\nInsira a ${o}° doação:`);
    doacao = Number(ler());
    if(doacao != -1){
    array.push(doacao)
    soma += doacao;
    }
    o++
}

console.log("\nAs doações recebidas foram:\n")
console.log(array.join(" - "))

console.log(`\nO projeto ${nome} recebeu ${array.length} doações, totalizando ${soma} reais.`);