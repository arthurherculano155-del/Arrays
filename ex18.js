import prompt from "prompt-sync";
let ler = prompt();

console.log("Informe  quantidade de notas");
let notas = Number(ler());
let totalNotas = [];

for(let i = 0; i < notas; i++){
    console.log(`\nDigite a ${i + 1}° nota:`);
    let nota = Number(ler());

    totalNotas.push(nota);
}

let menor = totalNotas[0];

console.log(`\nNotas digitadas:\n`);

for(let item of totalNotas){
    if(item < menor){
        menor = item
    }

    console.log(item.toFixed(1))
}

console.log(`\nMenor nota: ${menor.toFixed(1)}`);