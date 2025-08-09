class Cancion {
    public titulo: string;
    public genero: string;
    private _autor: string = "";

    constructor(titulo: string, genero: string) {
        this.titulo = titulo;
        this.genero = genero;
    }

    get autor(): string {
        return this._autor;
    }

    set autor(autor: string) {
        this._autor = autor;
    }

    mostrarDatos(): void {
        console.log(`Título: ${this.titulo}`);
        console.log(`Género: ${this.genero}`);
        console.log(`Autor: ${this._autor}`);
    }
}

// Pruebas
const cancion1 = new Cancion("Imagine", "Pop");
cancion1.autor = "John Lennon";
console.log("Prueba 1: Mostrar datos de la canción 1");
cancion1.mostrarDatos();
console.log("Autor obtenido con get:", cancion1.autor);
console.log("");

const cancion2 = new Cancion("Bohemian Rhapsody", "Rock");
cancion2.autor = "Freddie Mercury";
console.log("Prueba 2: Mostrar datos de la canción 2");
cancion2.mostrarDatos();
console.log("Autor obtenido con get:", cancion2.autor);
console.log("");

const cancion3 = new Cancion("Shape of You", "Pop");
console.log("Prueba 3: Mostrar datos de la canción 3 (sin autor asignado)");
cancion3.mostrarDatos();
console.log("Autor obtenido con get:", cancion3.autor);