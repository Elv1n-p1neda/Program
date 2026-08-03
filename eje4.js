import readline from "node:readline";

const inpt = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

inpt.question("Ingrese precio unitario del producto : $", function(precio_producto){
        inpt.question("Ingrese la cantidad que desea comprar : ", function(cantidad){

            if (precio_producto < 0){
                console.log('Error: Precio ingresado es invalido. Por favor intente nuevamente.')
            } else if (cantidad <= 0) {
                console.log('Error: Cantidad a comprar es invalida. Por favor intente nuevamente.')
        
            } else {
                const Total_pagar = parseFloat(precio_producto) * parseInt(cantidad);

                console.log(`Precio : $${precio_producto} | Cantidad a comprar : ${cantidad}`);

                console.log(`Total a pagar : $${Total_pagar}`);
            }
            

            inpt.close();
        })
    });