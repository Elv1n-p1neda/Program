import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingrese su nombre completo :  ", function(nombre_empleado){
    rl.question("Ingrese cantidad de horas trabajadas : ", function(horas_trabajadas){
        rl.question("Ingrese pago por horas trabajadas : ", function(pago_por_hora){
            //Convierta los valores numéricos utilizando las funciones globales correspondientes. Finalmente, calcule el salario semanal del empleado y muestre los resultados en pantalla.
            horas_trabajadas = parseFloat(horas_trabajadas) < -1 ? 0 : parseFloat(horas_trabajadas);
            pago_por_hora = parseFloat(pago_por_hora);

            if (horas_trabajadas > 0){
                const SalarioSemanal = horas_trabajadas * pago_por_hora;

                console.log(`Empleado : ${nombre_empleado}`);
                console.log(`Pago semanal : $${SalarioSemanal.toFixed(2)}`);

            } else {
                console.log("Error : Dato negativo ingresado es invalido")
            }

            
            rl.close();
        })
    })
})
