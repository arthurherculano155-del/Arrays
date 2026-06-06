import prompt from "prompt-sync";
let ler = prompt();

console.log("Insira a quantidade de números");
let numeros = Number(ler());
let total = [];

for(let i = 0; i < numeros; i++){
    console.log(`\nInsira o número ${i + 1}`);
    let n1 = Number(ler());

    total.push(n1);
}

console.log();

for(let item of total){
    console.log(`O dobro de ${item} é ${item * 2}`);
}