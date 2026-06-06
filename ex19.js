import prompt from "prompt-sync";
let ler = prompt();

console.log("Informe  quantidade de notas");
let notas = Number(ler());
let totalNotas = [];

let a = notaFinal(notas, totalNotas);

console.log(a)

function notaFinal(notas, totalNotas){
for(let i = 0; i < notas; i++){
    console.log(`\nDigite a ${i + 1}° nota:`);
    let nota = Number(ler());

    totalNotas.push(nota);
}

let soma = 0;

for(let item of totalNotas){
    soma += item;
}


let maior = totalNotas[0];
let menor = totalNotas[0];
let media = soma / totalNotas.length;

for(let item of totalNotas){
    if(item > maior){
        maior = item
    }
    
    if(item < menor){
        menor = item;
    }
}

console.log(`\nA média do aluno é: ${media.toFixed(1)}`);
console.log(`A maior nota do aluno é: ${maior.toFixed(1)}`);
return(`A menor nota do aluno é: ${menor.toFixed(1)}`);
}