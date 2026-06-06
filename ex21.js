import prompt from "prompt-sync";
let ler = prompt();

let array = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

console.log("Informe o dia (de 0 a 6)");
let dia = Number(ler());

console.log(`\n${array[dia]}`);