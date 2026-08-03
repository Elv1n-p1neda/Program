import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese cantidad de dinero en dolares : $", function(dolares){
    let euro = parseFloat(dolares) * 0.88;

    console.log(`Equivalencia en euros : ${euro.toFixed(2)}e`);

    rl.close();

});