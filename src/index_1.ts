class CabezeraPagina {
    private titulo: string = "";
    private color: string = "";
    private fuente: string = "";
    private alineacion: "left" | "center" | "right" = "left";

    obtenerPropiedades(titulo: string, color: string, fuente: string): void {
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
    }

    definirAlineacion(alineacion: "left" | "center" | "right"): void {
        this.alineacion = this.alineacion;
    }

    imprimir(): void {
        // Crear un elemento en h1
        const encabezado = document.createElement("h1");
        encabezado.textContent = this.titulo;
        encabezado.style.color = this.color;
        encabezado.style.fontFamily = this.fuente;
        encabezado.style.textAlign = this.alineacion;

        //<h1 style="color: "red"; fontFamily: "Arial"; textAlign: "center"">titulo</h1>

        document.body.appendChild(encabezado);
    }
}

// Uso de la clase
window.addEventListener("DOMContentLoaded", () => {
    const header = new CabezeraPagina();
    header.obtenerPropiedades("Mi header automatico","darkred","Arial");
    header.definirAlineacion("center");
    header.imprimir();
}
)