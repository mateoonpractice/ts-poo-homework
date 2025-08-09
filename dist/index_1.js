"use strict";
class CabezeraPagina {
    constructor() {
        this.titulo = "";
        this.color = "";
        this.fuente = "";
        this.alineacion = "left";
    }
    obtenerPropiedades(titulo, color, fuente) {
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
    }
    definirAlineacion(alineacion) {
        this.alineacion = this.alineacion;
    }
    imprimir() {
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
    header.obtenerPropiedades("Mi header automatico", "darkred", "Arial");
    header.definirAlineacion("center");
    header.imprimir();
});
//# sourceMappingURL=index_1.js.map