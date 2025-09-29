function descargarArchivo(base64Data, fileName) {
    var link = document.createElement("a");
    link.href = "data:application/pdf;base64," + base64Data;
    link.download = fileName;
    link.click();

}
// Función para filtrar libros por título
function buscarLibro() {
    let input = document.getElementById("txtBuscar").value.toLowerCase();
    let filas = document.querySelectorAll("#tablaLibros tbody tr");

    filas.forEach(fila => {
        let titulo = fila.querySelector("td:nth-child(1)").textContent.toLowerCase();
        if (titulo.includes(input)) {
            fila.style.display = "";
        } else {
            fila.style.display = "none";
        }
    });
}

// Función para limpiar búsqueda
function limpiarBusqueda() {
    document.getElementById("txtBuscar").value = "";
    buscarLibro();
}
