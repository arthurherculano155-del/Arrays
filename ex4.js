import prompt from "prompt-sync";
let ler = prompt();

console.log("Insira a quantidade de números que você quer");
let n1 = Number(ler());
let array = [];
console.log();

for(let i = 0; i < n1; i++){
    console.log(`Insira o número ${i + 1}`);
    let nu = Number(ler());

    array.push(nu);
}

console.log(`\nVocê digitou os números:\n`)

for(let i = array.length - 1; i >= 0; i--){
    console.log(array[i])
}