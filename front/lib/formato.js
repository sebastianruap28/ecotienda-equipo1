// =============================================================
// lib/formato.js: funciones pequenas para mostrar los datos
// QUE hace: escribe los precios en pesos y el nombre de cada categoria.
// PARA QUE: que todos los componentes muestren los datos igual.
// =============================================================
// Las categorias de la tienda: el valor (sin tildes, como en la API) y el nombre que se muestra.
// Es un arreglo de objetos; export = otros archivos lo pueden importar
export const CATEGORIAS = [
    { valor: "iluminacion", nombre: "Iluminación" },
    { valor: "climatizacion", nombre: "Climatización" },
    { valor: "cocina", nombre: "Cocina" },
    { valor: "solar", nombre: "Energía solar" },
];
// pesos: escribe un numero como plata colombiana. pesos(9500) -> "$9.500"
export function pesos(valor) {
    // Math.round = sin decimales; toLocaleString("es-CO") = con punto de miles
    return "$" + Math.round(valor).toLocaleString("es-CO");
}
// nombreCategoria: "solar" -> "Energía solar"
export function nombreCategoria(valor) {
    // find = busca el primer objeto cuyo valor coincida
    const categoria = CATEGORIAS.find((c) => c.valor === valor);
    // Si no lo encuentra, devuelve el valor tal cual
    return categoria ? categoria.nombre : valor;
}
