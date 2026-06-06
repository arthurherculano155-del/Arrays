import prompt from "prompt-sync";
let ler = prompt();

console.log("Insira o número da tabuada que deseja:");
let numero = Number(ler());
let tabuada = [];

for(let i = 0; i <= 10; i++){
    tabuada.push(numero * i);
}

console.log(`\nA tabuada do número ${numero} é:\n`)
for(let item of tabuada){
    console.log(item)
}