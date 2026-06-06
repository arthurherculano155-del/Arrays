import prompt from "prompt-sync";
let ler= prompt();

console.log("\nInforme a quantidade de pilotos");
let pilotos = Number(ler());
let posicaoInicial = [];


console.log("\nPosição Inicial:");

for(let i = 0; i < pilotos; i++){
    console.log(`\nInforme a posição inicial do ${i + 1}° piloto:`);
    let posicaoI = Number(ler());

    posicaoInicial.push(posicaoI);
}

let posicaoFinal = [];
console.log("\nPosição Final:");

for(let i = 0; i < pilotos; i++){
    console.log(`\nInforme a posição final do ${i + 1}° piloto:`);
    let posicaoF = Number(ler());

    posicaoFinal.push(posicaoF);
}

for(let i = 0; i < pilotos; i++){
    if(posicaoFinal[i] > posicaoInicial[i]){
        let diferenca = posicaoFinal[i] - posicaoInicial[i];
        console.log(`\nO ${i + 1}° piloto avançou ${diferenca} posições`);
    } else if(posicaoFinal[i] === posicaoInicial[i]){
        console.log(`O ${i + 1}° piloto manteve a mesma posição`);
    } else{
        let diferenca = posicaoInicial[i] - posicaoFinal[i];
        console.log(`O ${i + 1}° piloto retrocedeu ${diferenca} posições`);
    }
}