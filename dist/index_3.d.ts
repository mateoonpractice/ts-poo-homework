declare class Cancion {
    titulo: string;
    genero: string;
    private _autor;
    constructor(titulo: string, genero: string);
    get autor(): string;
    set autor(autor: string);
    mostrarDatos(): void;
}
declare const cancion1: Cancion;
declare const cancion2: Cancion;
declare const cancion3: Cancion;
//# sourceMappingURL=index_3.d.ts.map