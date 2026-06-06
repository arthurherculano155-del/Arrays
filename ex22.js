import Prompt from "prompt-sync";
let ler = Prompt();

let meses = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro"
];

console.log("\nInforme o mês");
let mes = Number(ler());

console.log(`\n${meses[mes]}`);