import prompt from "prompt-sync";
let ler = prompt();

console.log("\nInforme a quantidade de alunos na sala");
let quantidadeAlunos = Number(ler());

console.log("\nInforme a quantidade de notas para cada aluno:");
let total = Number(ler());

let reprovados = 0;
let medias = [];
let nomes = [];

for(let o = 0; o < quantidadeAlunos; o++){
    let soma = 0;
    console.log(`\nInforme o nome do ${o + 1}° aluno:`);
    let nome = ler();
    nomes.push(nome);

    for(let i = 0; i < total; i++){
        console.log(`\nDigite a ${i + 1}° nota de ${nomes[o]}`);
        let nota = Number(ler());

        while(nota > 10 || nota < 0){
            console.log("\nNotas abaixo de 0 ou acima de 10 são inválidas.");
            console.log(`\nDigite a ${i + 1}° nota de ${nomes[o]}`);
            nota = Number(ler());
        }
        soma += nota;
    }

    let media = soma / total;
    medias.push(media);
}

let maior = medias[0];
let menor = medias[0];

for(let item of medias){
    if(item < 6){
        reprovados++;
    }

    if(item > maior){
        maior = item;
    }
    if(item < menor){
        menor = item;
    }
}

if(reprovados === 0){
    console.log("\nTodos os alunos passaram!");
} else{
    console.log("\nNem todos os alunos passaram.");
}

console.log("Médias:\n");
for(let i = 0; i < quantidadeAlunos; i++){
    console.log(`${nomes[i]}: ${medias[i].toFixed(1)}`);
};
for(let i = 0; i < quantidadeAlunos; i++){
    if(medias[i] === maior){
        console.log(`\nMaior média da sala: ${nomes[i]}: ${maior.toFixed(1)}`);
    }
    
    if(medias[i] === menor){
        console.log(`\nMenor média da sala: ${nomes[i]}: ${menor.toFixed(1)}`);
    }
}
console.log(`\nQuantidade de reprovados: ${reprovados}`);