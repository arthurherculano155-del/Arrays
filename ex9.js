import prompt from "prompt-sync";
let ler = prompt();

console.log("Informe a quantidade de números");
let numeros = Number(ler());

let array = [];

for(let i = 0; i < numeros; i++){
    console.log(`\nInsira o número ${i + 1}`);
    let n1 = Number(ler());

    array.push(n1)
}

console.log(`\nVocê digitou os números:\n`)
console.log(array.join(" - "));

console.log("\nO dobro desses números é:\n")

for(let item of array){
    console.log(item * 2);
}