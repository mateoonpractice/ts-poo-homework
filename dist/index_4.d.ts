declare class Cuenta {
    nombre: string;
    cantidad: number;
    tipoCuenta: string;
    numeroCuenta: string;
    constructor(nombre: string, cantidad: number, tipoCuenta: string, numeroCuenta: string);
    depositar(): void;
    retirar(valor: number): void;
    mostrarDatos(): void;
}
declare const cuenta1: Cuenta;
//# sourceMappingURL=index_4.d.ts.map