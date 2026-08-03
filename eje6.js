import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese un dato cualquiera : ", function(dato){
    let dato_ingresado = parseFloat(dato);

    console.log(`Dato ingresado : ${dato}`);
    
    console.log(`Dato convertido con parseFloat: ${dato_ingresado}`);

    console.log(`Dato verificable si correspode a un numero con isNaN: ${isNaN(dato)}`)

    rl.close();
})
