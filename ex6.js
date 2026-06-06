import prompt from "prompt-sync";
let ler = prompt();

console.log("Insira um texto");
let text = ler()
let total = [];

for(let i = 0; i < text.length; i++){
    total.push(text[i]);
}

console.log("\nVocê digitou:\n")

for(let item of total){
    console.log(item);
}