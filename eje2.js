//Elabore un programa que solicite al usuario el precio de un producto y el porcentaje de descuento que se aplicará. Convierta ambos valores a datos numéricos utilizando las funciones globales correspondientes. Posteriormente, calcule el valor del descuento y el precio final que deberá pagar el cliente, mostrando ambos resultados en pantalla.

import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


rl.question("Enter price of product : ", function(price_product){
    rl.question("Enter descuent : ", function(descuent){
        let price = parseFloat(price_product);
        let descuent_apply = parseFloat(descuent);
        descuent_apply /= 100

        let total = price - (price * descuent_apply);

        console.log(`Tota a pagar : $${total.toFixed(2)}`)

        rl.close();
    })
})

