"use strict";
class Persona {
    constructor(nombre, apellido, direccion, telefono, edad) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.direccion = direccion;
        this.telefono = telefono;
        this.edad = edad;
    }
    esMayorDeEdad() {
        if (this.edad >= 18) {
            console.log("Es mayor de edad.");
        }
        else {
            console.log("No es mayor de edad.");
        }
    }
}
class Empleado extends Persona {
    constructor() {
        super(...arguments);
        this.sueldo = 0;
    }
    cargarSueldo(sueldo) {
        this.sueldo = sueldo;
    }
    imprimirSueldo() {
        console.log(`Sueldo: $${this.sueldo.toFixed(2)}`);
    }
    mostrarDatos() {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Apellido: ${this.apellido}`);
        console.log(`Dirección: ${this.direccion}`);
        console.log(`Teléfono: ${this.telefono}`);
        console.log(`Edad: ${this.edad}`);
    }
}
// Ejemplo de uso
const empleado1 = new Empleado("Carlos", "Ramírez", "Av. Central 123", "555-1234", 25);
empleado1.cargarSueldo(1500);
console.log("Datos del empleado:");
empleado1.mostrarDatos();
empleado1.esMayorDeEdad();
empleado1.imprimirSueldo();
//# sourceMappingURL=index_5.js.map