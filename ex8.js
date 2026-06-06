import prompt from "prompt-sync";
let ler = prompt();

console.log("Insira a quantidade de números aleatórios");
let n1 = Number(ler());

let array = [];

for(let i = 0.; i < n1; i++){
    array[i] = parseInt(Math.random() * 100);
}

console.log("\nOs números gerados de 0 a 100 foram:\n")
for(let item of array){
    console.log(item)
}