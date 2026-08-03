import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


rl.question("Ingrese una cantidad de longitud en metros : ", function(metros){
    let centimetros = parseFloat(metros) * 100;

    console.log(`Equivalencia en centimentros : ${centimetros} cm`);

    rl.close();
})