declare abstract class Persona {
    protected nombre: string;
    protected apellido: string;
    protected direccion: string;
    protected telefono: string;
    protected edad: number;
    constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number);
    esMayorDeEdad(): void;
    abstract mostrarDatos(): void;
}
declare class Empleado extends Persona {
    private sueldo;
    cargarSueldo(sueldo: number): void;
    imprimirSueldo(): void;
    mostrarDatos(): void;
}
declare const empleado1: Empleado;
//# sourceMappingURL=index_5.d.ts.map