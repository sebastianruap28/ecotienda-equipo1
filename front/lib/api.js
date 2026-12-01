// =============================================================
// lib/api.js: las funciones que llaman a la API
// QUE hace: cada funcion hace una peticion con fetch y devuelve
// los datos en JSON. Las paginas las usan con import.
// PARA QUE: que la direccion de la API y el manejo de errores esten
// en un solo lugar. Las paginas no saben como se habla con la API.
// =============================================================
// La direccion de la API: la que se prende con npm run dev en la carpeta api
const API = "http://localhost:3001/api";
// pedir: la funcion base. Hace la peticion y revisa la respuesta.
// ruta = por ejemplo "/productos"; opciones = el metodo y el cuerpo (si hay)
// async = la funcion espera respuestas (devuelve una PROMESA)
async function pedir(ruta, opciones = {}) {
    // fetch: hace la peticion HTTP. await = espera la respuesta sin congelar la pagina.
    // Si la API esta apagada, fetch lanza un error (y lo atrapa el catch de la pagina)
    const respuesta = await fetch(`${API}${ruta}`, {
        // ...opciones = copia el metodo y el cuerpo que llegaron
        ...opciones,
        // Content-Type: le dice a la API que el cuerpo va en JSON
        headers: { "Content-Type": "application/json" },
    });
    // .json(): convierte el texto JSON de la respuesta en un objeto de JavaScript
    const datos = await respuesta.json();
    // respuesta.ok = true si el codigo es 200 a 299. Si es 400 o 404, es un error
    if (!respuesta.ok) {
        // La API manda { errores: [...] } (400) o { error: "..." } (404).
        // join une la lista de errores en un solo texto
        const mensaje = datos.errores ? datos.errores.join(" ") : datos.error;
        // throw = lanza el error: la pagina lo atrapa en su catch y lo muestra
        throw new Error(mensaje || "La API respondio con un error.");
    }
    // Si todo salio bien, devuelve los datos
    return datos;
}
// --- Las funciones que usan las paginas (por eso llevan export) ---
// obtenerProductos: GET /api/productos, con el filtro de categoria opcional
export function obtenerProductos(categoria) {
    // Si la categoria es "todas" (o no llega), no se filtra
    const filtro = categoria && categoria !== "todas" ? `?categoria=${categoria}` : "";
    return pedir(`/productos${filtro}`);
}
// crearProducto: POST /api/productos. JSON.stringify convierte el objeto en texto JSON
export function crearProducto(producto) {
    return pedir("/productos", { method: "POST", body: JSON.stringify(producto) });
}
// eliminarProducto: DELETE /api/productos/:id
export function eliminarProducto(id) {
    return pedir(`/productos/${id}`, { method: "DELETE" });
}
// crearPedido: POST /api/pedidos con el cliente y los productos del carrito
export function crearPedido(pedido) {
    return pedir("/pedidos", { method: "POST", body: JSON.stringify(pedido) });
}
// obtenerPedidos: GET /api/pedidos
export function obtenerPedidos() {
    return pedir("/pedidos");
}