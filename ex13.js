import prompt from "prompt-sync";
let ler = prompt();

console.log("Informe a quantidade de números");
let quan = Number(ler());
let array = [];

for(let i = 0; i < quan; i++){
    console.log(`\nInforme o ${i + 1}° número:`);
    let n1 = Number(ler());
    array.push(n1)
}

console.log("\nOs números pares do vetor são:\n");

for(let item of array){
    if(item % 2 === 0){
        console.log(item);
    }
}