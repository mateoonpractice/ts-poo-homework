"use strict";
class Cuenta {
    constructor(nombre, cantidad, tipoCuenta, numeroCuenta) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.tipoCuenta = tipoCuenta;
        this.numeroCuenta = numeroCuenta;
    }
    depositar() {
        if (this.cantidad < 5) {
            console.log("El valor a depositar debe ser mayor a $5.00");
        }
        else {
            console.log(`Se ha depositado correctamente $${this.cantidad.toFixed(2)}`);
        }
    }
    retirar(valor) {
        if (valor < 5) {
            console.log("El valor a retirar debe ser mayor a $5.00");
            return;
        }
        if (this.cantidad <= 0) {
            console.log("No hay nada en la cuenta.");
            return;
        }
        if (valor > this.cantidad) {
            console.log("No hay suficiente saldo para retirar esa cantidad.");
            return;
        }
        this.cantidad -= valor;
        console.log(`Ha retirado $${valor.toFixed(2)}. Saldo restante: $${this.cantidad.toFixed(2)}`);
    }
    mostrarDatos() {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Tipo de cuenta: ${this.tipoCuenta}`);
        console.log(`Número de cuenta: ${this.numeroCuenta}`);
    }
}
// Ejemplo de uso
const cuenta1 = new Cuenta("Ana Pérez", 10, "Ahorro", "1234567890");
cuenta1.mostrarDatos();
cuenta1.depositar();
cuenta1.retirar(3); // Menor a $5.00
cuenta1.retirar(6); // Retiro válido
cuenta1.retirar(10); // Más de lo que queda
cuenta1.retirar(5); // Retiro válido si hay saldo
//# sourceMappingURL=index_4.js.map