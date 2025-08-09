abstract class Persona {
	protected nombre: string;
	protected apellido: string;
	protected direccion: string;
	protected telefono: string;
	protected edad: number;

	constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number) {
		this.nombre = nombre;
		this.apellido = apellido;
		this.direccion = direccion;
		this.telefono = telefono;
		this.edad = edad;
	}

	esMayorDeEdad(): void {
		if (this.edad >= 18) {
			console.log("Es mayor de edad.");
		} else {
			console.log("No es mayor de edad.");
		}
	}

	abstract mostrarDatos(): void;
}

class Empleado extends Persona {
	private sueldo: number = 0;

	cargarSueldo(sueldo: number): void {
		this.sueldo = sueldo;
	}

	imprimirSueldo(): void {
		console.log(`Sueldo: $${this.sueldo.toFixed(2)}`);
	}

	mostrarDatos(): void {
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
