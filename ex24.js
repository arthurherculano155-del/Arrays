import prompt from "prompt-sync";
let ler = prompt();

let soma = 0;
let array = [];

console.log("Insira o nome da instituição:");
let nome = ler();

console.log("\nInsira a quantidade de doações:");
let quan = Number(ler());

console.log("\nInsira a meta (R$):");
let meta = Number(ler());

for(let i = 0; i < quan; i++){
    console.log(`\nInforme a ${i + 1}° doação:`);
    let doacao = Number(ler());
    array.push(doacao);
}

let maior = array[0];

for(let item of array){
    if(item > maior){
        maior = item;
    }
    soma += item;
}

console.log("\nAs doações recebidas foram:\n");
console.log(array.join(" - "));

console.log(`\nO projeto ${nome} recebeu ${array.length} doações, totalizando ${soma} reais.`);
console.log(`\nA maior doação foi: R$ ${maior}`);
if(soma >= meta){
    console.log("Meta atingida!");
} else{
    console.log("A meta não foi atingida");
}