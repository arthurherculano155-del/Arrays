import prompt from "prompt-sync";
let ler = prompt();

console.log("Insira a quantidade de números");
let quan = Number(ler());

let array = [];

console.log('\nVetor 1:')
for(let i = 0; i < quan; i++){
    console.log(`\nDigite o ${i + 1}° número`);
    let n1 = Number(ler());

    array.push(n1);
}

console.log('\nVetor 2:')
let array2 = [];

for(let i = 0; i < quan; i++){
    console.log(`\nDigite o ${i + 1}° número`);
    let n2 = Number(ler());

    array2.push(n2);
}

let array3 = [];

for(let i = 0; i < quan; i++){
    let soma = array[i] + array2[i];
    array3.push(soma)
}

console.log(`\nA soma dos dois vetores é:\n`);

for(let item of array3){
    console.log(item);
}